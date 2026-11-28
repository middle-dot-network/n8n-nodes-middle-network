#!/usr/bin/env node
/**
 * Generates nodes/MiddleNetwork/generatedOperations.ts from the middle.network OpenAPI spec.
 *
 * Usage:
 *   node scripts/generate-from-openapi.mjs
 *   node scripts/generate-from-openapi.mjs --spec ./path/to/openapi.json
 *   node scripts/generate-from-openapi.mjs --spec https://api.middle.network/v1/openapi.json
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DEFAULT_SPEC = 'https://api.middle.network/v1/openapi.json';
const OUT_FILE = path.join(ROOT, 'nodes', 'MiddleNetwork', 'generatedOperations.ts');
const CODEX_FILE = path.join(ROOT, 'nodes', 'MiddleNetwork', 'MiddleNetwork.node.json');

// High-level domain terms kept alongside per-tool aliases in MiddleNetwork.node.json.
const BASE_ALIASES = ['Network', 'Email Deliverability'];

// Browser-session or redundant tools that are not meaningful inside headless n8n workflows:
// - browser-net, dns-leak: require an interactive browser session
// - my-ip: returns the n8n runner's single-stack egress IP rather than a target or end-user IP
// - reverse-ip: PTR-only duplicate of reverse-dns (does not enumerate co-hosted domains)
const EXCLUDED_TOOLS = new Set(['browser-net', 'dns-leak', 'my-ip', 'reverse-ip']);

// Clean resource taxonomy (alphabetized by display name).
const RESOURCES = [
	{ value: 'certificate', name: 'Certificate & TLS' },
	{ value: 'converter', name: 'Converter & Decoder' },
	{ value: 'dns', name: 'DNS' },
	{ value: 'email', name: 'Email' },
	{ value: 'network', name: 'Network & Ownership' },
];

// Explicit mapping of each open (free-key) tool id -> { resource, name, action, multiline?, aliases? }.
const TOOL_META = {
	// Certificate & TLS
	'cert-decoder': {
		resource: 'certificate',
		name: 'Decode Certificate or CSR',
		action: 'Decode a PEM certificate or CSR',
		multiline: ['text'],
		aliases: ['PEM', 'CSR', 'X.509', 'SSL', 'TLS'],
	},
	'ct-logs': {
		resource: 'certificate',
		name: 'Search Certificate Transparency Logs',
		action: 'Search certificate transparency logs for a domain',
		aliases: ['Certificate Transparency', 'CT Logs'],
	},
	ja4: {
		resource: 'certificate',
		name: 'Decode JA4 Fingerprint',
		action: 'Decode a JA4 or JA4+ fingerprint',
		aliases: ['JA4', 'JA3', 'TLS Fingerprint'],
	},

	// Converter & Decoder
	encoders: {
		resource: 'converter',
		name: 'Encode or Decode Text',
		action: 'Encode or decode Base64, URL, Hex, or JWT text',
		multiline: ['text'],
		aliases: ['Base64', 'JWT', 'Hex', 'URL Encode'],
	},
	'ip-convert': {
		resource: 'converter',
		name: 'Convert IP Address Format',
		action: 'Convert an IP address between decimal, hex, binary, and IPv6 forms',
		aliases: ['IPv4', 'IPv6'],
	},
	'mac-ipv6': {
		resource: 'converter',
		name: 'Convert MAC to IPv6',
		action: 'Convert a MAC address to an EUI-64 IPv6 address',
		aliases: ['EUI-64', 'SLAAC'],
	},
	'mac-vendor': {
		resource: 'converter',
		name: 'Look Up MAC Vendor',
		action: 'Look up the IEEE OUI hardware vendor, country, and category for a MAC address',
		aliases: ['MAC', 'OUI'],
	},
	punycode: {
		resource: 'converter',
		name: 'Convert Punycode / IDN',
		action: 'Convert between Unicode domain names and Punycode',
		aliases: ['Punycode', 'IDN'],
	},
	subnet: {
		resource: 'converter',
		name: 'Calculate Subnet / CIDR',
		action: 'Calculate subnet masks, ranges, and usable hosts for a CIDR block',
		aliases: ['Subnet', 'CIDR', 'Netmask'],
	},
	'time-convert': {
		resource: 'converter',
		name: 'Convert Timestamp or TTL',
		action: 'Convert Unix timestamps, ISO dates, or DNS TTL values',
		aliases: ['Timestamp', 'Epoch', 'TTL'],
	},
	'user-agent': {
		resource: 'converter',
		name: 'Look Up User-Agent',
		action: 'Identify a browser, crawler, or verified bot from a User-Agent string',
		aliases: ['User-Agent', 'Crawler', 'Verified Bots'],
	},

	// DNS
	'dns-auth-vs-cache': {
		resource: 'dns',
		name: 'Compare Authoritative vs Cached',
		action: 'Compare authoritative and cached DNS answers across regions',
		aliases: ['Authoritative DNS'],
	},
	'dns-health': {
		resource: 'dns',
		name: 'Check DNS Health',
		action: 'Run a DNS health check on a domain',
		aliases: ['Nameserver', 'SOA'],
	},
	'dns-lookup': {
		resource: 'dns',
		name: 'Look Up All DNS Records',
		action: 'Look up all DNS records for a domain',
		aliases: ['DNS', 'nslookup', 'dig', 'CNAME', 'TXT', 'CAA', 'SRV'],
	},
	'dns-propagation': {
		resource: 'dns',
		name: 'Check DNS Propagation',
		action: 'Check global DNS propagation for a domain',
		aliases: ['Propagation'],
	},
	'dns-record': {
		resource: 'dns',
		name: 'Look Up Single DNS Record',
		action: 'Look up a single DNS record type for a domain',
		aliases: ['AAAA'],
	},
	'dns-speed': {
		resource: 'dns',
		name: 'Test DNS Resolver Speed',
		action: 'Compare DNS resolver response times globally',
		aliases: ['Resolver'],
	},
	dnssec: {
		resource: 'dns',
		name: 'Validate DNSSEC',
		action: 'Validate DNSSEC chain and signatures for a domain',
		aliases: ['DNSSEC', 'DNSKEY', 'DS'],
	},
	'reverse-dns': {
		resource: 'dns',
		name: 'Look Up Reverse DNS (PTR)',
		action: 'Look up reverse DNS PTR records for an IP address',
		aliases: ['Reverse DNS', 'rDNS', 'PTR'],
	},
	subdomains: {
		resource: 'dns',
		name: 'Find Subdomains',
		action: 'Find discovered subdomains for a domain',
		aliases: ['Subdomain'],
	},
	'zone-format': {
		resource: 'dns',
		name: 'Format Zone File',
		action: 'Parse and format a DNS zone file',
		multiline: ['text'],
		aliases: ['Zone File', 'BIND'],
	},
	'zone-precheck': {
		resource: 'dns',
		name: 'Pre-Check Zone on Nameserver',
		action: 'Pre-check a domain zone against new nameservers before delegation',
		aliases: ['DNS Migration'],
	},

	// Email
	bimi: {
		resource: 'email',
		name: 'Check BIMI',
		action: 'Check BIMI brand indicator records for a domain',
		aliases: ['BIMI', 'VMC'],
	},
	blacklist: {
		resource: 'email',
		name: 'Check Blacklists (DNSBL)',
		action: 'Check an IP address or domain against email blacklists',
		aliases: ['Blacklist', 'Blocklist', 'DNSBL', 'RBL', 'Spamhaus', 'IP Reputation'],
	},
	'bulk-sender': {
		resource: 'email',
		name: 'Check Bulk Sender Compliance',
		action: 'Check Google and Yahoo bulk email sender compliance for a domain',
		aliases: ['Bulk Sender'],
	},
	dkim: {
		resource: 'email',
		name: 'Check DKIM',
		action: 'Check DKIM signing keys for a domain',
		aliases: ['DKIM', 'DomainKeys'],
	},
	dmarc: {
		resource: 'email',
		name: 'Check DMARC',
		action: 'Check the DMARC policy for a domain',
		aliases: ['DMARC'],
	},
	'dmarc-reports': {
		resource: 'email',
		name: 'Analyse DMARC Report',
		action: 'Analyse a DMARC aggregate report (.xml, .gz, .zip, or pasted XML)',
		multiline: ['text'],
		customDmarc: true,
		aliases: ['DMARC Report', 'RUA'],
	},
	'email-generators': {
		resource: 'email',
		name: 'Generate Email Auth Record',
		action: 'Generate an SPF, DMARC, DKIM, BIMI, or MTA-STS DNS record',
		multiline: ['text', 'publicKey'],
		customEmailGen: true,
		aliases: ['Record Generator'],
	},
	'email-headers': {
		resource: 'email',
		name: 'Analyse Email Headers',
		action: 'Parse email headers, hops, and authentication results',
		multiline: ['text'],
		aliases: ['Email Headers', 'ARC'],
	},
	'email-score': {
		resource: 'email',
		name: 'Get Domain Email Score',
		action: 'Run an overall email deliverability score check for a domain',
		aliases: ['Email Score'],
	},
	'mta-sts': {
		resource: 'email',
		name: 'Check MTA-STS',
		action: 'Check MTA-STS encryption policy for a domain',
		aliases: ['MTA-STS', 'SMTP TLS'],
	},
	mx: {
		resource: 'email',
		name: 'Look Up MX Records',
		action: 'Look up mail exchange (MX) records for a domain',
		aliases: ['MX', 'Mail Server'],
	},
	spf: {
		resource: 'email',
		name: 'Check SPF',
		action: 'Check the SPF record and lookup count for a domain',
		aliases: ['SPF', 'Sender Policy Framework'],
	},
	'tls-rpt': {
		resource: 'email',
		name: 'Check TLS-RPT',
		action: 'Check the SMTP TLS reporting (TLS-RPT) record for a domain',
		aliases: ['TLS-RPT', 'TLSRPT'],
	},

	// Network & Ownership
	asn: {
		resource: 'network',
		name: 'Look Up BGP / ASN',
		action: 'Look up BGP and ASN details for an IP or AS number',
		aliases: ['ASN', 'BGP', 'RPKI', 'Peering', 'Autonomous System'],
	},
	'bulk-ip': {
		resource: 'network',
		name: 'Look Up Bulk IPs',
		action: 'Look up up to 50 IP addresses in one request',
		multiline: ['text'],
		aliases: ['Bulk IP'],
	},
	'domain-age': {
		resource: 'network',
		name: 'Check Domain Age & Expiry',
		action: 'Check registration age, expiry, and registrar for a domain',
		aliases: ['Domain Age', 'Domain Expiry'],
	},
	'domain-available': {
		resource: 'network',
		name: 'Check Domain Availability',
		action: 'Check whether a domain name appears available or registered',
		aliases: ['Domain Availability'],
	},
	geoip: {
		resource: 'network',
		name: 'Look Up IP Geolocation',
		action: 'Look up geographic location and network for an IP address',
		aliases: ['GeoIP', 'Geolocation'],
	},
	whois: {
		resource: 'network',
		name: 'Look Up Domain WHOIS / RDAP',
		action: 'Look up WHOIS and RDAP registration records for a domain',
		aliases: ['WHOIS', 'RDAP', 'Registrar'],
	},
	'whois-ip': {
		resource: 'network',
		name: 'Look Up IP WHOIS / RDAP',
		action: 'Look up WHOIS and RDAP ownership records for an IP address',
		aliases: ['Abuse Contact', 'Netblock'],
	},
};

// Non-tool GET reference operations useful in workflows (probe discovery and slow ASN part polling).
const REFERENCE_OPS = [
	{
		id: 'list-probes',
		route: '/v1/probes',
		method: 'GET',
		resource: 'dns',
		name: 'List Probe Locations',
		action: 'List available global probe locations and tier limits',
		description:
			'List probe region IDs, cities, countries, continents, and tier caps to use with global DNS operations',
		aliases: ['Probes'],
		queryFields: [],
	},
	{
		id: 'asn-parts',
		route: '/v1/asn/parts',
		method: 'GET',
		resource: 'network',
		name: 'Poll Pending ASN Parts',
		action: 'Poll cached slow RIPEstat parts for an ASN lookup',
		description:
			'Read cached background RIPEstat downloads (history and visibility) after Look Up BGP / ASN returns data.pending without spending daily quota',
		aliases: ['RIPEstat'],
		queryFields: [
			{
				displayName: 'AS Number',
				name: 'asn',
				required: true,
				type: 'string',
				default: '',
				placeholder: 'AS13335',
				description: 'AS number to check, with or without the AS prefix (for example AS13335 or 13335)',
				routing: {
					send: {
						type: 'query',
						property: 'asn',
					},
				},
			},
		],
		optionalQueryFields: [
			{
				displayName: 'Parts',
				name: 'parts',
				type: 'multiOptions',
				options: [
					{ name: 'History', value: 'history' },
					{ name: 'Visibility', value: 'visibility' },
				],
				default: [],
				description: 'Which cached parts to check. Leave empty to check both history and visibility.',
				routing: {
					send: {
						type: 'query',
						property: 'parts',
						value: '={{$value.length ? $value.join(",") : undefined}}',
					},
				},
			},
		],
	},
];

// Sensible defaults for optional enum fields that have no explicit default in the OpenAPI schema
// (prevents alphabetical sorting from selecting regional resolvers such as 114dns).
const PREFERRED_ENUM_DEFAULTS = {
	resolver: 'cloudflare',
	compare: 'authoritative',
};

const ENUM_LABELS = {
	authoritative: 'Authoritative Nameserver',
	cloudflare: 'Cloudflare (1.1.1.1)',
	google: 'Google (8.8.8.8)',
	quad9: 'Quad9 (9.9.9.9)',
	opendns: 'OpenDNS',
	adguard: 'AdGuard DNS',
	controld: 'Control D',
	nextdns: 'NextDNS',
	cleanbrowsing: 'CleanBrowsing',
	dnssb: 'DNS.SB',
	dns4eu: 'DNS4EU',
	he: 'Hurricane Electric',
	comodo: 'Comodo Secure DNS',
	yandex: 'Yandex DNS',
	alidns: 'AliDNS',
	dnspod: 'DNSPod',
	'114dns': '114DNS',
	all: 'All Resolvers',
	spf: 'SPF',
	dmarc: 'DMARC',
	dkim: 'DKIM',
	bimi: 'BIMI',
	'mta-sts': 'MTA-STS',
	auto: 'Auto-Detect',
	jwt: 'Decode JWT',
	base64: 'Decode Base64',
	base64url: 'Decode Base64URL',
	url: 'Decode URL',
	hex: 'Decode Hex',
	encode: 'Encode All Formats',
	'encode-base64': 'Encode Base64',
	'encode-url': 'Encode URL',
	'encode-hex': 'Encode Hex',
	'-all': 'Hard Fail (-all)',
	'~all': 'Soft Fail (~all)',
	'?all': 'Neutral (?all)',
	'+all': 'Pass All (+all, unsafe)',
	r: 'Relaxed (r)',
	s: 'Strict (s)',
	'0': 'All Mechanisms Failed (0)',
	'1': 'Any Mechanism Failed (1)',
	d: 'DKIM Failed (d)',
	rsa: 'RSA',
	ed25519: 'Ed25519',
};

const FIELD_LABELS = {
	domain: 'Domain',
	ip: 'IP Address',
	target: 'Target',
	text: 'Text',
	type: 'Type',
	types: 'Record Types',
	resolver: 'Resolver',
	resolvers: 'Resolvers',
	compare: 'Compare Against Resolver',
	dnssec: 'Request DNSSEC Records',
	regions: 'Probe Regions',
	selector: 'DKIM Selector',
	ns: 'Nameserver',
	prefix: 'IPv6 Prefix',
	timezone: 'Time Zone',
	senders: 'Authorised Senders',
	spfPolicy: 'SPF All Policy',
	policy: 'Domain Policy (p=)',
	subdomainPolicy: 'Subdomain Policy (sp=)',
	pct: 'Percentage (pct=)',
	rua: 'Aggregate Reports (rua=)',
	ruf: 'Forensic Reports (ruf=)',
	adkim: 'DKIM Alignment (adkim=)',
	aspf: 'SPF Alignment (aspf=)',
	fo: 'Failure Options (fo=)',
	keyType: 'DKIM Algorithm (k=)',
	publicKey: 'Public Key (PEM or Base64)',
	logoUrl: 'SVG Logo URL (l=)',
	vmcUrl: 'VMC / CMC Certificate URL (a=)',
	mxHosts: 'Authorised MX Hosts',
	stsMode: 'MTA-STS Mode',
	stsMaxAge: 'MTA-STS Max Age (Seconds)',
};

const EMAIL_GEN_FIELDS_BY_TYPE = {
	spf: ['senders', 'spfPolicy'],
	dmarc: ['policy', 'rua', 'subdomainPolicy', 'pct', 'adkim', 'aspf', 'ruf', 'fo'],
	dkim: ['selector', 'keyType', 'publicKey'],
	bimi: ['logoUrl', 'vmcUrl'],
	'mta-sts': ['mxHosts', 'stsMode', 'stsMaxAge'],
};

function cleanText(raw) {
	return String(raw || '')
		.replace(/\u2014/g, ' - ')
		.replace(/[\u2018\u2019]/g, "'")
		.replace(/[\u201C\u201D]/g, '"')
		.replace(/\s+/g, ' ')
		.trim();
}

function formatDescription(raw, { isBoolean = false } = {}) {
	let s = cleanText(raw);
	if (!s) return isBoolean ? 'Whether to enable this option' : '';
	if (isBoolean && !/^whether\b/i.test(s)) {
		s = `Whether to ${s[0].toLowerCase()}${s.slice(1)}`;
	}
	const multiSentence = /[.!?]\s+[A-Z0-9]/.test(s);
	if (multiSentence) {
		if (!/[.!?]$/.test(s)) s += '.';
	} else {
		s = s.replace(/\.+$/, '');
	}
	return s;
}

function labelForField(key) {
	if (FIELD_LABELS[key]) return FIELD_LABELS[key];
	return key
		.replace(/[-_]/g, ' ')
		.replace(/\b\w/g, (c) => c.toUpperCase());
}

function labelForEnum(v) {
	if (ENUM_LABELS[v]) return ENUM_LABELS[v];
	if (/^[A-Z0-9]+$/.test(v)) return v;
	return v
		.replace(/[-_]/g, ' ')
		.replace(/\b\w/g, (c) => c.toUpperCase());
}

function sortByName(arr) {
	return [...arr].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
}

function sortByDisplayName(arr) {
	return [...arr].sort((a, b) =>
		a.displayName.localeCompare(b.displayName, 'en', { sensitivity: 'base' }),
	);
}

function buildFieldProperty(key, prop, { required, isMultiline, displayOptions }) {
	const displayName = labelForField(key);
	const isBoolean = prop.type === 'boolean';
	const description = formatDescription(prop.description || `Input value for ${displayName}`, {
		isBoolean,
	});
	const placeholder =
		prop.examples && prop.examples.length > 0 && typeof prop.examples[0] === 'string'
			? cleanText(prop.examples[0]).slice(0, 80)
			: undefined;

	const base = {
		displayName,
		name: key,
		...(displayOptions ? { displayOptions } : {}),
		...(required ? { required: true } : {}),
	};

	if (key === 'regions' && prop.type === 'array') {
		return {
			...base,
			displayName: 'Probe Region Names or IDs',
			type: 'multiOptions',
			typeOptions: {
				loadOptionsMethod: 'getProbeRegions',
			},
			default: [],
			description:
				'Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
			routing: {
				send: {
					type: 'body',
					property: 'input.regions',
					value: '={{$value.length ? $value : undefined}}',
				},
			},
		};
	}

	if (prop.type === 'boolean') {
		return {
			...base,
			type: 'boolean',
			default: Boolean(prop.default ?? false),
			description,
			routing: {
				send: {
					type: 'body',
					property: `input.${key}`,
				},
			},
		};
	}

	if (prop.type === 'integer' || prop.type === 'number') {
		return {
			...base,
			type: 'number',
			default: prop.default ?? prop.minimum ?? 0,
			...(prop.minimum != null || prop.maximum != null
				? {
						typeOptions: {
							...(prop.minimum != null ? { minValue: prop.minimum } : {}),
							...(prop.maximum != null ? { maxValue: prop.maximum } : {}),
						},
					}
				: {}),
			description,
			routing: {
				send: {
					type: 'body',
					property: `input.${key}`,
				},
			},
		};
	}

	if (prop.type === 'string' && Array.isArray(prop.enum)) {
		const options = sortByName(
			prop.enum.map((v) => ({
				name: labelForEnum(v),
				value: v,
			})),
		);
		const preferred = PREFERRED_ENUM_DEFAULTS[key];
		const def =
			prop.default != null && prop.enum.includes(prop.default)
				? prop.default
				: preferred && prop.enum.includes(preferred)
					? preferred
					: options[0].value;
		return {
			...base,
			type: 'options',
			options,
			default: def,
			description,
			routing: {
				send: {
					type: 'body',
					property: `input.${key}`,
				},
			},
		};
	}

	if (prop.type === 'array' && Array.isArray(prop.items?.enum)) {
		const options = sortByName(
			prop.items.enum.map((v) => ({
				name: labelForEnum(v),
				value: v,
			})),
		);
		return {
			...base,
			type: 'multiOptions',
			options,
			default: [],
			description,
			routing: {
				send: {
					type: 'body',
					property: `input.${key}`,
					value: '={{$value.length ? $value : undefined}}',
				},
			},
		};
	}

	if (prop.type === 'array') {
		return {
			...base,
			type: 'string',
			default: '',
			placeholder:
				key === 'senders'
					? 'include:_spf.google.com, ip4:192.0.2.10'
					: key === 'mxHosts'
						? '*.mail.protection.outlook.com, aspmx.l.google.com'
						: 'item1, item2',
			description: formatDescription(`${prop.description || displayName} Comma-separated list`),
			routing: {
				send: {
					type: 'body',
					property: `input.${key}`,
					value:
						'={{$value ? $value.split(",").map((item) => item.trim()).filter(Boolean) : undefined}}',
				},
			},
		};
	}

	return {
		...base,
		type: 'string',
		...(isMultiline ? { typeOptions: { rows: 5 } } : {}),
		default: typeof prop.default === 'string' ? prop.default : '',
		...(placeholder ? { placeholder } : {}),
		description,
		routing: {
			send: {
				type: 'body',
				property: `input.${key}`,
				...(required ? {} : { value: '={{$value || undefined}}' }),
			},
		},
	};
}

function buildDmarcProperties(show) {
	return [
		{
			displayName: 'Input Mode',
			name: 'dmarcInputMode',
			type: 'options',
			noDataExpression: true,
			displayOptions: { show },
			options: [
				{
					name: 'Base64 File String',
					value: 'base64',
					description: 'Pass a base64-encoded .xml, .gz, .xml.gz, or .zip report string',
				},
				{
					name: 'Binary File (.xml, .gz, .zip)',
					value: 'binary',
					description:
						'Read an attached DMARC report directly from a binary field (such as Gmail or IMAP)',
				},
				{
					name: 'Raw XML Text',
					value: 'text',
					description: 'Paste or pass uncompressed RFC 7489 DMARC XML text',
				},
			],
			default: 'binary',
			description: 'How the DMARC aggregate report is provided',
		},
		{
			displayName: 'Input Binary Field',
			name: 'binaryPropertyName',
			type: 'string',
			required: true,
			default: 'data',
			placeholder: 'attachment_0',
			displayOptions: {
				show: {
					...show,
					dmarcInputMode: ['binary'],
				},
			},
			description:
				'Name of the binary property containing the .xml, .gz, .xml.gz, or .zip DMARC attachment (max 1 MB)',
		},
		{
			displayName: 'DMARC XML',
			name: 'text',
			type: 'string',
			required: true,
			typeOptions: { rows: 6 },
			default: '',
			placeholder: '<?xml version="1.0"?><feedback>...</feedback>',
			displayOptions: {
				show: {
					...show,
					dmarcInputMode: ['text'],
				},
			},
			description: 'Uncompressed RFC 7489 DMARC aggregate report XML starting with <feedback>',
		},
		{
			displayName: 'Base64 File',
			name: 'file',
			type: 'string',
			required: true,
			typeOptions: { rows: 4 },
			default: '',
			displayOptions: {
				show: {
					...show,
					dmarcInputMode: ['base64'],
				},
			},
			description: 'Base64-encoded .xml, .gz, .xml.gz, or .zip DMARC report file (max 1 MB)',
		},
		{
			displayName: 'Filename',
			name: 'filename',
			type: 'string',
			default: '',
			placeholder: 'google.com!example.com!1700000000!1700086400.xml.gz',
			displayOptions: {
				show: {
					...show,
					dmarcInputMode: ['base64'],
				},
			},
			description: 'Optional original filename for display metadata',
		},
	];
}

function buildEmailGenProperties(show, schema, multilineSet) {
	const props = schema.properties || {};
	const out = [];

	out.push(
		buildFieldProperty('type', props.type, {
			required: true,
			isMultiline: false,
			displayOptions: { show },
		}),
	);
	out.push(
		buildFieldProperty('domain', props.domain, {
			required: false,
			isMultiline: false,
			displayOptions: { show },
		}),
	);

	out.push({
		displayName:
			'Private keys are never generated on middle.network servers. Paste an existing public key to format the TXT record, or leave Public Key blank for OpenSSL instructions. For local browser key generation, use <a href="https://middle.network/email-authentication/spf-dmarc-generator/" target="_blank">middle.network</a>.',
		name: 'dkimKeyNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				...show,
				type: ['dkim'],
			},
		},
	});

	for (const [recordKind, keys] of Object.entries(EMAIL_GEN_FIELDS_BY_TYPE)) {
		const typeShow = { ...show, type: [recordKind] };
		for (const k of keys) {
			if (!props[k]) continue;
			out.push(
				buildFieldProperty(k, props[k], {
					required: false,
					isMultiline: multilineSet.has(k),
					displayOptions: { show: typeShow },
				}),
			);
		}
	}

	if (props.text) {
		out.push({
			displayName: 'Additional Fields',
			name: 'additionalFields',
			type: 'collection',
			placeholder: 'Add Field',
			default: {},
			displayOptions: { show },
			options: [
				buildFieldProperty('text', props.text, {
					required: false,
					isMultiline: true,
					displayOptions: undefined,
				}),
			],
		});
	}

	return out;
}

async function loadSpec(source) {
	if (/^https?:\/\//i.test(source)) {
		const res = await fetch(source);
		if (!res.ok) throw new Error(`Failed to fetch ${source}: HTTP ${res.status}`);
		return res.json();
	}
	return JSON.parse(await readFile(path.resolve(source), 'utf8'));
}

async function main() {
	const argIdx = process.argv.indexOf('--spec');
	const specSource = argIdx >= 0 && process.argv[argIdx + 1] ? process.argv[argIdx + 1] : DEFAULT_SPEC;
	const spec = await loadSpec(specSource);

	const toolsByResource = Object.fromEntries(RESOURCES.map((r) => [r.value, []]));
	const unmapped = [];

	for (const [route, methods] of Object.entries(spec.paths || {})) {
		const op = methods?.post;
		if (!op || !op['x-mn-tool'] || op['x-mn-active']) continue;
		const id = op['x-mn-tool'];
		if (EXCLUDED_TOOLS.has(id)) continue;

		const meta = TOOL_META[id];
		if (!meta) {
			unmapped.push(id);
			continue;
		}
		const ref = op.requestBody?.content?.['application/json']?.schema?.properties?.input?.$ref;
		const schemaName = ref ? ref.split('/').pop() : null;
		const schema = schemaName ? spec.components?.schemas?.[schemaName] : { properties: {} };
		const firstParagraph = cleanText((op.description || op.summary || '').split('\n\n')[0]);

		toolsByResource[meta.resource].push({
			id,
			route,
			cost: op['x-mn-cost'] ?? 2,
			meta,
			schema: schema || { properties: {} },
			description: formatDescription(firstParagraph),
		});
	}

	if (unmapped.length) {
		throw new Error(
			`Found open tools in OpenAPI spec not mapped in TOOL_META: ${unmapped.join(', ')}`,
		);
	}

	for (const refOp of REFERENCE_OPS) {
		toolsByResource[refOp.resource].push({
			id: refOp.id,
			route: refOp.route,
			method: refOp.method,
			cost: 0,
			meta: {
				resource: refOp.resource,
				name: refOp.name,
				action: refOp.action,
				aliases: refOp.aliases || [],
			},
			schema: { properties: {} },
			description: formatDescription(refOp.description),
			queryFields: refOp.queryFields || [],
			optionalQueryFields: refOp.optionalQueryFields || [],
		});
	}

	const properties = [];

	// 1. Resource selector
	properties.push({
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: sortByName(RESOURCES),
		default: sortByName(RESOURCES)[0].value,
	});

	// 2. Per-resource Operation selectors + tool input properties
	const fieldProperties = [];
	for (const res of sortByName(RESOURCES)) {
		const tools = toolsByResource[res.value].sort((a, b) =>
			a.meta.name.localeCompare(b.meta.name, 'en', { sensitivity: 'base' }),
		);
		if (!tools.length) continue;

		const opOptions = tools.map((t) => {
			const method = t.method || 'POST';
			const hasRequired = (t.schema.required || []).length > 0;
			return {
				name: t.meta.name,
				value: t.id,
				action: t.meta.action,
				description: t.description,
				routing: {
					request: {
						method,
						url: t.route,
						returnFullResponse: true,
						ignoreHttpStatusErrors: true,
						...(method === 'POST' && !hasRequired ? { body: { input: {} } } : {}),
					},
					...(t.meta.customDmarc
						? {
								send: {
									preSend: ['__PREPARE_DMARC__'],
								},
							}
						: {}),
					output: {
						postReceive: ['__HANDLE_RESPONSE__'],
					},
				},
			};
		});

		properties.push({
			displayName: 'Operation',
			name: 'operation',
			type: 'options',
			noDataExpression: true,
			displayOptions: {
				show: {
					resource: [res.value],
				},
			},
			options: opOptions,
			default: opOptions[0].value,
		});

		for (const t of tools) {
			const show = {
				resource: [res.value],
				operation: [t.id],
			};

			if (t.method === 'GET') {
				for (const field of t.queryFields || []) {
					fieldProperties.push({
						...field,
						displayOptions: { show },
					});
				}
				if ((t.optionalQueryFields || []).length > 0) {
					fieldProperties.push({
						displayName: 'Additional Fields',
						name: 'additionalFields',
						type: 'collection',
						placeholder: 'Add Field',
						default: {},
						displayOptions: { show },
						options: sortByDisplayName(t.optionalQueryFields),
					});
				}
				continue;
			}

			const multilineSet = new Set(t.meta.multiline || []);
			if (t.meta.customDmarc) {
				fieldProperties.push(...buildDmarcProperties(show));
				continue;
			}
			if (t.meta.customEmailGen) {
				fieldProperties.push(...buildEmailGenProperties(show, t.schema, multilineSet));
				continue;
			}

			const reqSet = new Set(t.schema.required || []);
			const promoteSet = new Set(t.meta.promoteFields || []);
			const entries = Object.entries(t.schema.properties || {});

			const topEntries = entries.filter(([k]) => reqSet.has(k) || promoteSet.has(k));
			const optionalEntries = entries.filter(([k]) => !reqSet.has(k) && !promoteSet.has(k));

			for (const [k, prop] of topEntries) {
				fieldProperties.push(
					buildFieldProperty(k, prop, {
						required: reqSet.has(k),
						isMultiline: multilineSet.has(k),
						displayOptions: { show },
					}),
				);
			}

			if (optionalEntries.length > 0) {
				const collectionOptions = sortByDisplayName(
					optionalEntries.map(([k, prop]) =>
						buildFieldProperty(k, prop, {
							required: false,
							isMultiline: multilineSet.has(k),
							displayOptions: undefined,
						}),
					),
				);
				fieldProperties.push({
					displayName: 'Additional Fields',
					name: 'additionalFields',
					type: 'collection',
					placeholder: 'Add Field',
					default: {},
					displayOptions: { show },
					options: collectionOptions,
				});
			}
		}
	}

	properties.push(...fieldProperties);

	const totalOps = Object.values(toolsByResource).reduce((n, list) => n + list.length, 0);
	const serialized = JSON.stringify(properties, null, '\t')
		.replace(/"__HANDLE_RESPONSE__"/g, 'handleMiddleNetworkResponse')
		.replace(/"__PREPARE_DMARC__"/g, 'prepareDmarcReportRequest');
	const output = `// Auto-generated from middle.network OpenAPI spec (${spec.info?.version || '0.1.0'}) - ${totalOps} operations.
// Regenerate with: npm run generate
import type { INodeProperties } from 'n8n-workflow';
import { handleMiddleNetworkResponse, prepareDmarcReportRequest } from './errorHandler';

export const middleNetworkProperties: INodeProperties[] = ${serialized};
`;

	await writeFile(OUT_FILE, output, 'utf8');

	// Sync codex alias list in MiddleNetwork.node.json from all active operations so every tool is searchable.
	const seenAliases = new Map();
	const addAlias = (term) => {
		const cleaned = cleanText(term);
		if (!cleaned) return;
		const key = cleaned.toLowerCase();
		if (!seenAliases.has(key)) seenAliases.set(key, cleaned);
	};
	for (const term of BASE_ALIASES) addAlias(term);
	for (const list of Object.values(toolsByResource)) {
		for (const t of list) {
			for (const term of t.meta.aliases || []) addAlias(term);
		}
	}
	const sortedAliases = [...seenAliases.values()].sort((a, b) =>
		a.localeCompare(b, 'en', { sensitivity: 'base' }),
	);
	const codex = JSON.parse(await readFile(CODEX_FILE, 'utf8'));
	codex.alias = sortedAliases;
	await writeFile(CODEX_FILE, `${JSON.stringify(codex, null, '\t')}\n`, 'utf8');

	console.log(
		`Generated ${OUT_FILE} with ${totalOps} operations across ${RESOURCES.length} resources and synced ${sortedAliases.length} codex aliases.`,
	);
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
