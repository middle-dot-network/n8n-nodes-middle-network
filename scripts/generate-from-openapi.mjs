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

// Tools that only execute on VM probes (raw ICMP / traceroute / MTR / MTU) and should only offer VM probe locations.
const VM_ONLY_TOOLS = new Set(['ping', 'traceroute', 'tcp-traceroute', 'mtr', 'mtu']);

// Safe routing value expressions that handle both arrays and comma-separated strings from upstream n8n expressions.
const CSV_QUERY_EXPR =
	'={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).join(",") || undefined) : ($value ? String($value).split(",").map((item) => item.trim()).filter(Boolean).join(",") || undefined : undefined)}}';
const STRING_ARRAY_BODY_EXPR =
	'={{Array.isArray($value) ? ($value.map((item) => String(item).trim()).filter(Boolean).length ? $value.map((item) => String(item).trim()).filter(Boolean) : undefined) : ($value ? (String($value).split(",").map((item) => item.trim()).filter(Boolean).length ? String($value).split(",").map((item) => item.trim()).filter(Boolean) : undefined) : undefined)}}';
const NUMBER_ARRAY_BODY_EXPR =
	'={{Array.isArray($value) ? ($value.map((item) => Number(item)).filter((n) => Number.isFinite(n)).length ? $value.map((item) => Number(item)).filter((n) => Number.isFinite(n)) : undefined) : ($value ? (String($value).split(",").map((item) => Number(item.trim())).filter((n) => Number.isFinite(n)).length ? String($value).split(",").map((item) => Number(item.trim())).filter((n) => Number.isFinite(n)) : undefined) : undefined)}}';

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
	{ value: 'website', name: 'Website' },
];

// Explicit mapping of each tool id -> { resource, name, action, multiline?, promoteFields?, aliases? }.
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
	'pqc-readiness': {
		resource: 'certificate',
		name: 'Check Post-Quantum Cryptography (PQC) Readiness',
		action: 'Audit Post-Quantum Cryptography (PQC / quantum-safe) TLS 1.3 ML-KEM readiness, mail STARTTLS, and CycloneDX 1.6 Cryptographic Bill of Materials (CBOM)',
		aliases: ['PQC', 'Post-Quantum', 'Post-Quantum Cryptography', 'Quantum-Safe', 'Quantum-Resistant', 'ML-KEM', 'Kyber', 'CBOM', 'Cryptographic Bill of Materials', 'CNSA 2.0'],
	},
	protocols: {
		resource: 'certificate',
		name: 'Check HTTP/2, HTTP/3 & TLS Support',
		action: 'Check HTTP/2, HTTP/3 (QUIC), TLS 1.3, and live IPv6 reachability for a domain',
		aliases: ['HTTP/2', 'HTTP/3', 'QUIC', 'TLS 1.3'],
	},
	tls: {
		resource: 'certificate',
		name: 'Inspect SSL / TLS Certificate',
		action: 'Inspect live TLS certificate chain, protocol versions, ciphers, and ML-KEM post-quantum key exchange',
		aliases: ['SSL Certificate', 'TLS Expiry', 'Cipher Suite'],
	},

	// Converter & Decoder
	encoders: {
		resource: 'converter',
		name: 'Encode or Decode Text',
		action: 'Encode or decode Base64, Base64URL, URL, Hex, or JSON Web Token (JWT) text',
		multiline: ['text'],
		aliases: ['Base64', 'Base64URL', 'JWT', 'JSON Web Token', 'Hex', 'URL Encode'],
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
		action: 'Convert between Unicode Internationalised Domain Names (IDN) and Punycode with homograph spoofing checks',
		aliases: ['Punycode', 'IDN', 'Internationalised Domain Name', 'Homograph'],
	},
	subnet: {
		resource: 'converter',
		name: 'Calculate Subnet / CIDR',
		action: 'Calculate subnet masks, ranges, and usable hosts for a CIDR (Classless Inter-Domain Routing) block',
		aliases: ['Subnet', 'CIDR', 'Classless Inter-Domain Routing', 'Netmask'],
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
	'dns-blocklists': {
		resource: 'dns',
		name: 'Check DNS Blocklists (100+ Filter Lists)',
		action: 'Check a domain and its CNAME targets against 100+ DNS filter and threat blocklists',
		aliases: ['DNS Blocklist', 'Pi-hole', 'AdGuard', 'HaGeZi', 'OISD', 'Threat List'],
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
		aliases: ['DNS', 'Domain Name System', 'Extended DNS Errors', 'EDE', 'RFC 8914', 'nslookup', 'dig', 'CNAME', 'TXT', 'CAA', 'SRV'],
	},
	'dns-propagation': {
		resource: 'dns',
		name: 'Check DNS Propagation',
		action: 'Check global DNS propagation and Geo-DNS consensus for a domain',
		aliases: ['Propagation', 'DNS Propagation', 'Geo-DNS'],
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
		action: 'Validate DNSSEC (Domain Name System Security Extensions) chain and signatures for a domain',
		aliases: ['DNSSEC', 'Domain Name System Security Extensions', 'DNSKEY', 'DS'],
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
		action: 'Discover live subdomains and flag dangling CNAME subdomain takeover risks for a domain',
		aliases: ['Subdomain', 'Subdomain Takeover', 'Dangling CNAME', 'Shadow IT'],
	},
	'zone-format': {
		resource: 'dns',
		name: 'Format Zone File',
		action: 'Parse and format a BIND or Azure DNS zone file',
		multiline: ['text'],
		promoteFields: ['text'],
		aliases: ['Zone File', 'BIND'],
	},
	'zone-precheck': {
		resource: 'dns',
		name: 'Pre-Check Zone on Nameserver',
		action: 'Pre-check a domain zone (live or uploaded BIND/Azure file) against new or current nameservers',
		multiline: ['text'],
		promoteFields: ['domain', 'ns'],
		aliases: ['DNS Migration', 'Zone Pre-Check', 'Nameserver Cutover'],
	},

	// Email
	bimi: {
		resource: 'email',
		name: 'Check BIMI',
		action: 'Check BIMI (Brand Indicators for Message Identification) records and VMC/CMC logo for a domain',
		aliases: ['BIMI', 'Brand Indicators for Message Identification', 'VMC', 'CMC'],
	},
	blacklist: {
		resource: 'email',
		name: 'Check Blacklists (DNSBL)',
		action: 'Check an IP address or domain against email blacklists',
		aliases: ['Blacklist', 'Blocklist', 'DNSBL', 'RBL', 'Spamhaus', 'IP Reputation'],
	},
	'disposable-email': {
		resource: 'email',
		name: 'Check Disposable / Burner Email',
		action: 'Check whether an email address or domain is a disposable or burner inbox',
		aliases: ['Disposable Email', 'Burner Email', 'Temp Mail', 'Throwaway Email', 'Burner MX', 'Signup Fraud'],
	},
	'bulk-sender': {
		resource: 'email',
		name: 'Check Bulk Sender Compliance',
		action: 'Check Google, Yahoo, and Outlook bulk email sender compliance for a domain',
		aliases: ['Bulk Sender'],
	},
	dane: {
		resource: 'email',
		name: 'Check DANE / TLSA',
		action: 'Check DANE (DNS-Based Authentication of Named Entities) TLSA records and mail server certificate match',
		aliases: ['DANE', 'DNS-Based Authentication of Named Entities', 'TLSA'],
	},
	dkim: {
		resource: 'email',
		name: 'Check DKIM',
		action: 'Check DKIM (DomainKeys Identified Mail) signing keys for a domain',
		aliases: ['DKIM', 'DomainKeys', 'DomainKeys Identified Mail'],
	},
	dmarc: {
		resource: 'email',
		name: 'Check DMARC',
		action: 'Check the DMARC (Domain-based Message Authentication) policy for a domain',
		aliases: ['DMARC', 'Domain-based Message Authentication'],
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
		action: 'Check MTA-STS (Mail Transfer Agent Strict Transport Security) encryption policy for a domain',
		aliases: ['MTA-STS', 'Mail Transfer Agent Strict Transport Security', 'SMTP TLS'],
	},
	mx: {
		resource: 'email',
		name: 'Look Up MX Records',
		action: 'Look up mail exchange (MX) records for a domain',
		aliases: ['MX', 'Mail Server'],
	},
	smtp: {
		resource: 'email',
		name: 'Test SMTP & STARTTLS',
		action: 'Connect to mail servers to test SMTP banner, EHLO, and STARTTLS',
		aliases: ['SMTP', 'STARTTLS'],
	},
	spf: {
		resource: 'email',
		name: 'Check SPF',
		action: 'Check the SPF (Sender Policy Framework) record and lookup count for a domain',
		aliases: ['SPF', 'Sender Policy Framework'],
	},
	'tls-rpt': {
		resource: 'email',
		name: 'Check TLS-RPT',
		action: 'Check the SMTP TLS reporting (TLS-RPT) record for a domain',
		aliases: ['TLS-RPT', 'TLSRPT', 'SMTP TLS Reporting'],
	},
	'tls-rpt-reports': {
		resource: 'email',
		name: 'Analyse TLS-RPT Report',
		action: 'Analyse an SMTP TLS-RPT report (.json, .json.gz, .gz, .zip, or pasted JSON)',
		multiline: ['text'],
		customTlsRpt: true,
		aliases: ['TLS-RPT Report', 'RFC 8460'],
	},

	// Network & Ownership
	asn: {
		resource: 'network',
		name: 'Look Up BGP / ASN',
		action: 'Look up Border Gateway Protocol (BGP), Autonomous System Number (ASN), and RPKI details for an IP or AS number',
		aliases: ['ASN', 'Autonomous System Number', 'BGP', 'Border Gateway Protocol', 'RPKI', 'Resource Public Key Infrastructure', 'Peering', 'Autonomous System'],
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
	'domain-report': {
		resource: 'network',
		name: 'Run Domain Report',
		action: 'Run a combined DNS, email, web, TLS, and ownership report for a domain',
		aliases: ['Domain Report'],
	},
	geoip: {
		resource: 'network',
		name: 'Look Up IP Geolocation',
		action: 'Look up geographic location and network for an IP address',
		aliases: ['GeoIP', 'Geolocation'],
	},
	mtr: {
		resource: 'network',
		name: 'Run MTR Path Test',
		action: 'Run a combined ping and traceroute (My Traceroute / MTR) from global probes',
		aliases: ['MTR', 'My Traceroute', 'Packet Loss'],
	},
	mtu: {
		resource: 'network',
		name: 'Test Path MTU',
		action: 'Measure Path Maximum Transmission Unit (Path MTU / PMTUD) and packet fragmentation to a host',
		aliases: ['MTU', 'PMTU', 'Path MTU', 'PMTUD', 'Maximum Transmission Unit'],
	},
	ping: {
		resource: 'network',
		name: 'Run ICMP Ping',
		action: 'Run ICMP ping latency and loss tests from global probes',
		aliases: ['Ping', 'ICMP', 'Latency'],
	},
	'port-check': {
		resource: 'network',
		name: 'Check Open TCP Ports',
		action: 'Check up to 10 TCP ports on a host from global probes',
		aliases: ['Port Check', 'TCP Port'],
	},
	'port-scan': {
		resource: 'network',
		name: 'Scan Common Service Ports',
		action: 'Scan common service ports on an authorised host to verify firewall exposure',
		aliases: ['Port Scan', 'Open Ports'],
	},
	'tcp-ping': {
		resource: 'network',
		name: 'Run TCP Ping',
		action: 'Measure TCP handshake latency to a host and port from global probes',
		aliases: ['TCP Ping'],
	},
	'tcp-traceroute': {
		resource: 'network',
		name: 'Run TCP Traceroute',
		action: 'Trace the network path to a host over a specific TCP port',
		aliases: ['TCP Traceroute'],
	},
	traceroute: {
		resource: 'network',
		name: 'Run Traceroute',
		action: 'Trace the network path to a host from global probes',
		aliases: ['Traceroute', 'Network Path'],
	},
	whois: {
		resource: 'network',
		name: 'Look Up Domain WHOIS / RDAP',
		action: 'Look up domain WHOIS and Registration Data Access Protocol (RDAP) registration records',
		aliases: ['WHOIS', 'RDAP', 'Registration Data Access Protocol', 'Registrar'],
	},
	'whois-ip': {
		resource: 'network',
		name: 'Look Up IP WHOIS / RDAP',
		action: 'Look up WHOIS and RDAP ownership records for an IP address',
		aliases: ['Abuse Contact', 'Netblock'],
	},

	// Website
	'bot-operator': {
		resource: 'website',
		name: 'Check Bot Operator Directory',
		action: 'Verify a bot operator across verified directories and Web Bot Auth keys',
		aliases: ['Bot Operator', 'AI Crawler'],
	},
	'bulk-redirects': {
		resource: 'website',
		name: 'Check Bulk Redirects',
		action: 'Trace redirect chains and status codes for up to 25 URLs at once',
		multiline: ['text'],
		aliases: ['Bulk Redirects'],
	},
	'crawler-files': {
		resource: 'website',
		name: 'Check robots.txt & Crawler Files',
		action: 'Inspect live robots.txt, sitemap links, and llms.txt on a domain',
		aliases: ['robots.txt', 'llms.txt'],
	},
	favicon: {
		resource: 'website',
		name: 'Check Favicon in Search',
		action: 'Inspect website favicons for Google Search eligibility, crawlability, and pixel sizes',
		aliases: ['Favicon', 'Google Search Icon', 'Apple Touch Icon'],
	},
	geoblock: {
		resource: 'website',
		name: 'Check Global Geo-Blocking',
		action: 'Check whether a URL is geo-blocked, censored, or WAF-challenged across regions',
		aliases: ['Geoblock', 'Geo-blocking', 'Censorship', 'Regional Access', 'WAF'],
	},
	'hostile-check': {
		resource: 'website',
		name: 'Scan for Hostile Payloads',
		action: 'Scan a URL for injection payloads, hidden iframes, or forced downloads',
		aliases: ['Malicious URL', 'Phishing'],
	},
	http: {
		resource: 'website',
		name: 'Check HTTP & Timing',
		action: 'Load a URL from global probes and inspect status, headers, and timing',
		aliases: ['HTTP', 'Headers', 'TTFB'],
	},
	'is-it-down': {
		resource: 'website',
		name: 'Check Website Uptime',
		action: 'Check whether a website is up or down across global probe locations',
		aliases: ['Uptime', 'Is It Down', 'Outage'],
	},
	'meta-links': {
		resource: 'website',
		name: 'Check Meta Tags & Broken Links',
		action: 'Inspect HTML meta tags, Open Graph tags, and broken links on a page',
		aliases: ['Meta Tags', 'Open Graph', 'Broken Links'],
	},
	redirects: {
		resource: 'website',
		name: 'Trace Redirect Chain',
		action: 'Trace HTTP redirect hops and detect loops for a URL',
		aliases: ['Redirects', '301', '302'],
	},
	'robots-builder': {
		resource: 'website',
		name: 'Test & Lint robots.txt',
		action: 'Validate and test robots.txt rules offline against search and AI crawlers',
		multiline: ['text'],
		aliases: ['Robots Tester', 'RFC 9309'],
	},
	'security-headers': {
		resource: 'website',
		name: 'Grade Security Headers',
		action: 'Check HSTS, Content Security Policy (CSP), X-Frame-Options, and other HTTP security headers',
		aliases: ['Security Headers', 'HSTS', 'HTTP Strict Transport Security', 'CSP', 'Content Security Policy'],
	},
	'security-txt': {
		resource: 'website',
		name: 'Decode & Build security.txt',
		action: 'Decode, validate, or generate an RFC 9116 security.txt file offline',
		multiline: ['text'],
		promoteFields: ['text'],
		aliases: ['security.txt', 'RFC 9116', 'VDP', 'CSAF'],
	},
	sitemap: {
		resource: 'website',
		name: 'Validate XML Sitemap',
		action: 'Fetch and validate a website XML sitemap and sitemap index',
		aliases: ['Sitemap', 'SEO'],
	},
	'tech-detect': {
		resource: 'website',
		name: 'Detect Website Technologies',
		action: 'Detect CMS, frameworks, CDN, analytics, and server stack on a URL',
		aliases: ['Tech Stack', 'Wappalyzer', 'CDN'],
	},
	'web-bot-auth': {
		resource: 'website',
		name: 'Check Web Bot Auth',
		action: 'Validate a bot RFC 9421 Web Bot Auth key directory (/.well-known/http-message-signatures-directory)',
		aliases: ['Web Bot Auth', 'RFC 9421'],
	},
	'web-speed': {
		resource: 'website',
		name: 'Test Website Speed & Assets',
		action: 'Measure global or regional HTTP/HTTPS phase timings, Time to First Byte (TTFB), compression, and asset weight',
		aliases: ['Website Speed', 'Page Speed', 'Global Speed', 'Time to First Byte'],
	},
};

// Non-tool GET reference operations useful in workflows (health check, probe discovery, ASN part polling).
const REFERENCE_OPS = [
	{
		id: 'health-check',
		route: '/v1/health',
		method: 'GET',
		resource: 'network',
		name: 'Run Domain Health Check',
		action: 'Run an all-in-one Domain Health Check across DNS, email, web, TLS, network, and ownership',
		description:
			'Run a complete Domain Health Check returning a 0 to 100 score, plain-English and technical findings, and copy-paste fixes (15 units)',
		aliases: ['Health Check', 'Domain Audit'],
		staticQuery: { format: 'json' },
		queryFields: [
			{
				displayName: 'Domain',
				name: 'domain',
				required: true,
				type: 'string',
				default: '',
				placeholder: 'example.com',
				description: 'Domain name to audit (for example example.com)',
				routing: {
					send: {
						type: 'query',
						property: 'domain',
					},
				},
			},
		],
		optionalQueryFields: [
			{
				displayName: 'Probe Region Names or IDs',
				name: 'regions',
				type: 'multiOptions',
				typeOptions: {
					loadOptionsMethod: 'getProbeRegions',
				},
				default: [],
				description:
					'Choose from the list, or specify canonical <country>-<city> IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
				routing: {
					send: {
						type: 'query',
						property: 'regions',
						value: CSV_QUERY_EXPR,
					},
				},
			},
			{
				displayName: 'Sections',
				name: 'sections',
				type: 'multiOptions',
				options: [
					{ name: 'DNS', value: 'dns' },
					{ name: 'Email', value: 'email' },
					{ name: 'Network', value: 'network' },
					{ name: 'Ownership', value: 'ownership' },
					{ name: 'TLS', value: 'tls' },
					{ name: 'Web', value: 'web' },
				],
				default: [],
				description: 'Only run selected sections. Leave empty for the full check.',
				routing: {
					send: {
						type: 'query',
						property: 'sections',
						value: CSV_QUERY_EXPR,
					},
				},
			},
			{
				displayName: 'Time Zone',
				name: 'tz',
				type: 'string',
				default: '',
				placeholder: 'Europe/London',
				description: 'Optional IANA time zone used to choose nearest default probes when Regions is empty',
				routing: {
					send: {
						type: 'query',
						property: 'tz',
						value: '={{$value || undefined}}',
					},
				},
			},
		],
	},
	{
		id: 'list-probes',
		route: '/v1/probes',
		method: 'GET',
		resource: 'dns',
		name: 'List Probe Locations',
		action: 'List available global probe locations and tier limits',
		description:
			'List canonical <country>-<city> probe region IDs, cities, countries, continents, and tier caps to use with global operations',
		aliases: ['Probes'],
		queryFields: [],
		optionalQueryFields: [
			{
				displayName: 'Features',
				name: 'features',
				type: 'string',
				default: '',
				placeholder: 'http-h3-quic, ipv6',
				description:
					'Optional comma-separated feature filter (for example http-h3-quic, ipv6, http-tls-details, raw-icmp). Returns only locations supporting every requested feature.',
				routing: {
					send: {
						type: 'query',
						property: 'features',
						value: CSV_QUERY_EXPR,
					},
				},
			},
		],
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
						value: CSV_QUERY_EXPR,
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
	method: 'GET',
	ua: 'chrome',
	acceptLanguage: 'en',
	ipVersion: 'auto',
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
	'encode-base64url': 'Encode Base64URL',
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
	GET: 'GET',
	HEAD: 'HEAD',
	default: 'middle.network Default',
	chrome: 'Chrome (Desktop)',
	iphone: 'iPhone (Mobile)',
	android: 'Android (Mobile)',
	firefox: 'Firefox (Desktop)',
	googlebot: 'Googlebot',
	en: 'English (en)',
	local: 'Local Probe Language',
	ipv4: 'IPv4 Only (A)',
	ipv6: 'IPv6 Only (AAAA)',
	threat: 'Threat (Malware / Phishing / Scam)',
	ads: 'Ads & Trackers',
	regional: 'Regional Filter Lists',
	risk: 'Risk (Abused TLDs / DynDNS)',
	policy: 'Policy (Gambling / NSFW / Piracy / Social)',
	icmp: 'ICMP',
	tcp443: 'TCP 443',
	udp: 'UDP',
	dns: 'DNS',
	email: 'Email',
	network: 'Network',
	registration: 'Registration',
	web: 'Web',
	expected: 'Expected State (Servers Match File)',
	current: 'Current State (Export Drift + Migration)',
	target: 'Target State (Preview Diff + Verify Staging)',
};

const FIELD_LABELS = {
	domain: 'Domain',
	ip: 'IP Address',
	target: 'Target',
	url: 'URL',
	text: 'Text',
	file: 'Base64 File',
	filename: 'Filename',
	type: 'Type',
	types: 'Record Types',
	method: 'HTTP Method',
	mode: 'Probe Mode',
	ua: 'User-Agent Preset',
	port: 'Port',
	ports: 'Ports',
	count: 'Packet Count',
	parts: 'Report Sections',
	testUrls: 'Test URLs',
	bots: 'Target Bots',
	canonicalVariants: 'Check Canonical Variants',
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
	category: 'Blocklist Category',
	includeMail: 'Include Mail (MX STARTTLS / MTA-STS / DANE)',
	includeAssets: 'Include HTML Compression & Asset Weight Audit',
	followRedirects: 'Follow Redirects',
	acceptLanguage: 'Accept-Language Header',
	ipVersion: 'IP Address Family',
	zoneRole: 'Zone File Role',
	comment: 'Comment Header',
	contacts: 'Security Contacts',
	expires: 'Expiry Timestamp',
	expiresDays: 'Expiry Days Ahead',
	encryption: 'PGP Encryption Key URIs',
	acknowledgments: 'Acknowledgments URLs',
	preferredLanguages: 'Preferred Languages',
	canonical: 'Canonical URLs',
	hiring: 'Security Hiring URLs',
	csaf: 'CSAF Feed URLs',
};

// Sensible defaults for optional numeric fields that have no explicit default in the OpenAPI schema
// (prevents falling back to minimum=1 on DMARC pct).
const PREFERRED_NUMERIC_DEFAULTS = {
	pct: 100,
};

// Tool-specific field label overrides where a shared property key has different meaning per tool.
const TOOL_FIELD_LABELS = {
	'security-txt': {
		policy: 'Vulnerability Disclosure Policy URLs',
	},
};

const EMAIL_GEN_FIELDS_BY_TYPE = {
	spf: ['senders', 'spfPolicy'],
	dmarc: ['policy', 'rua'],
	dkim: ['selector', 'keyType', 'publicKey'],
	bimi: ['logoUrl', 'vmcUrl'],
	'mta-sts': ['mxHosts', 'stsMode', 'stsMaxAge'],
};

const EMAIL_GEN_OPTIONAL_BY_TYPE = {
	dmarc: ['subdomainPolicy', 'pct', 'adkim', 'aspf', 'fo', 'ruf'],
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

function labelForField(key, toolId) {
	if (toolId && TOOL_FIELD_LABELS[toolId]?.[key]) return TOOL_FIELD_LABELS[toolId][key];
	if (FIELD_LABELS[key]) return FIELD_LABELS[key];
	return key
		.replace(/[-_]/g, ' ')
		.replace(/\b\w/g, (c) => c.toUpperCase());
}

function labelForEnum(v, key) {
	if (key === 'fo' && v === 's') return 'SPF Failed (s)';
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

function buildFieldProperty(key, prop, { required, isMultiline, displayOptions, toolId }) {
	const displayName = labelForField(key, toolId);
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
		const isVmOnly = Boolean(toolId && VM_ONLY_TOOLS.has(toolId));
		return {
			...base,
			displayName: 'Probe Region Names or IDs',
			type: 'multiOptions',
			typeOptions: {
				loadOptionsMethod: isVmOnly ? 'getVmProbeRegions' : 'getProbeRegions',
			},
			default: [],
			description: isVmOnly
				? 'Choose from available VM probe locations, or specify canonical <country>-<city> IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>'
				: 'Choose from the list, or specify canonical <country>-<city> IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
			routing: {
				send: {
					type: 'body',
					property: 'input.regions',
					value: STRING_ARRAY_BODY_EXPR,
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

	if ((prop.type === 'integer' || prop.type === 'number') && Array.isArray(prop.enum)) {
		const options = [...prop.enum]
			.sort((a, b) => Number(a) - Number(b))
			.map((v) => ({
				name: key === 'port' ? `Port ${v}` : String(v),
				value: v,
			}));
		const def =
			prop.default != null && prop.enum.includes(prop.default)
				? prop.default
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

	if (prop.type === 'integer' || prop.type === 'number') {
		return {
			...base,
			type: 'number',
			default: prop.default ?? PREFERRED_NUMERIC_DEFAULTS[key] ?? prop.minimum ?? 0,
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
				name: labelForEnum(v, key),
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
				name: labelForEnum(v, key),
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
					value: STRING_ARRAY_BODY_EXPR,
				},
			},
		};
	}

	if (prop.type === 'array') {
		const isNumericArray = prop.items?.type === 'integer' || prop.items?.type === 'number';
		return {
			...base,
			type: 'string',
			default: '',
			placeholder:
				key === 'senders'
					? 'include:_spf.google.com, ip4:192.0.2.10'
					: key === 'mxHosts'
						? '*.mail.protection.outlook.com, aspmx.l.google.com'
						: key === 'ports'
							? '80, 443, 22'
							: key === 'testUrls'
								? '/, /blog/, /admin/'
								: key === 'bots'
									? 'Googlebot, GPTBot, ClaudeBot'
									: 'item1, item2',
			description: formatDescription(`${prop.description || displayName} Comma-separated list`),
			routing: {
				send: {
					type: 'body',
					property: `input.${key}`,
					value: isNumericArray ? NUMBER_ARRAY_BODY_EXPR : STRING_ARRAY_BODY_EXPR,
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

function buildTlsRptProperties(show) {
	return [
		{
			displayName: 'Input Mode',
			name: 'tlsRptInputMode',
			type: 'options',
			noDataExpression: true,
			displayOptions: { show },
			options: [
				{
					name: 'Base64 File String',
					value: 'base64',
					description: 'Pass a base64-encoded .json, .json.gz, .gz, or .zip report string',
				},
				{
					name: 'Binary File (.json, .gz, .zip)',
					value: 'binary',
					description:
						'Read an attached SMTP TLS-RPT report directly from a binary field (such as Gmail or IMAP)',
				},
				{
					name: 'Raw JSON Text',
					value: 'text',
					description: 'Paste or pass uncompressed RFC 8460 TLS-RPT JSON text',
				},
			],
			default: 'binary',
			description: 'How the SMTP TLS-RPT aggregate report is provided',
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
					tlsRptInputMode: ['binary'],
				},
			},
			description:
				'Name of the binary property containing the .json, .json.gz, .gz, or .zip TLS-RPT attachment (max 1 MB)',
		},
		{
			displayName: 'TLS-RPT JSON',
			name: 'text',
			type: 'string',
			required: true,
			typeOptions: { rows: 6 },
			default: '',
			placeholder: '{"organization-name":"Google Inc.","policies":[...]}',
			displayOptions: {
				show: {
					...show,
					tlsRptInputMode: ['text'],
				},
			},
			description: 'Uncompressed RFC 8460 SMTP TLS-RPT aggregate report JSON',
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
					tlsRptInputMode: ['base64'],
				},
			},
			description: 'Base64-encoded .json, .json.gz, .gz, or .zip TLS-RPT report file (max 1 MB)',
		},
		{
			displayName: 'Filename',
			name: 'filename',
			type: 'string',
			default: '',
			placeholder: 'google.com!example.com!1700000000!1700086400.json.gz',
			displayOptions: {
				show: {
					...show,
					tlsRptInputMode: ['base64'],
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
			toolId: 'email-generators',
		}),
	);
	out.push(
		buildFieldProperty('domain', props.domain, {
			required: false,
			isMultiline: false,
			displayOptions: { show },
			toolId: 'email-generators',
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
					toolId: 'email-generators',
				}),
			);
		}
	}

	const typesWithOptional = new Set(Object.keys(EMAIL_GEN_OPTIONAL_BY_TYPE));
	for (const [recordKind, optKeys] of Object.entries(EMAIL_GEN_OPTIONAL_BY_TYPE)) {
		const optFields = optKeys
			.filter((k) => props[k])
			.map((k) =>
				buildFieldProperty(k, props[k], {
					required: false,
					isMultiline: multilineSet.has(k),
					displayOptions: undefined,
					toolId: 'email-generators',
				}),
			);
		if (props.text) {
			optFields.push(
				buildFieldProperty('text', props.text, {
					required: false,
					isMultiline: true,
					displayOptions: undefined,
					toolId: 'email-generators',
				}),
			);
		}
		if (optFields.length > 0) {
			out.push({
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: { show: { ...show, type: [recordKind] } },
				options: sortByDisplayName(optFields),
			});
		}
	}

	const otherTypes = Object.keys(EMAIL_GEN_FIELDS_BY_TYPE).filter((k) => !typesWithOptional.has(k));
	if (props.text && otherTypes.length > 0) {
		out.push({
			displayName: 'Additional Fields',
			name: 'additionalFields',
			type: 'collection',
			placeholder: 'Add Field',
			default: {},
			displayOptions: { show: { ...show, type: otherTypes } },
			options: [
				buildFieldProperty('text', props.text, {
					required: false,
					isMultiline: true,
					displayOptions: undefined,
					toolId: 'email-generators',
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
		if (!op || !op['x-mn-tool']) continue;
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
			`Found tools in OpenAPI spec not mapped in TOOL_META: ${unmapped.join(', ')}`,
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
			staticQuery: refOp.staticQuery,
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
			const preSend = t.meta.customDmarc
				? ['__PREPARE_DMARC__']
				: t.meta.customTlsRpt
					? ['__PREPARE_TLS_RPT__']
					: null;
			return {
				name: t.meta.name,
				value: t.id,
				action: t.meta.action,
				description: t.description,
				routing: {
					request: {
						method,
						url: t.route,
						...(t.staticQuery ? { qs: t.staticQuery } : {}),
						returnFullResponse: true,
						ignoreHttpStatusErrors: true,
						...(method === 'POST' && !hasRequired ? { body: { input: {} } } : {}),
					},
					...(preSend ? { send: { preSend } } : {}),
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
			if (t.meta.customTlsRpt) {
				fieldProperties.push(...buildTlsRptProperties(show));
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
						toolId: t.id,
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
							toolId: t.id,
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
		.replace(/"__PREPARE_DMARC__"/g, 'prepareDmarcReportRequest')
		.replace(/"__PREPARE_TLS_RPT__"/g, 'prepareTlsRptReportRequest');
	const output = `// Auto-generated from middle.network OpenAPI spec (${spec.info?.version || '0.1.0'}) - ${totalOps} operations.
// Regenerate with: npm run generate
import type { INodeProperties } from 'n8n-workflow';
import {
	handleMiddleNetworkResponse,
	prepareDmarcReportRequest,
	prepareTlsRptReportRequest,
} from './errorHandler';

export const middleNetworkProperties: INodeProperties[] = ${serialized};
`;

	await writeFile(OUT_FILE, output, 'utf8');

	// Sync codex alias list in MiddleNetwork.node.json from all operations so every tool is searchable.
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
