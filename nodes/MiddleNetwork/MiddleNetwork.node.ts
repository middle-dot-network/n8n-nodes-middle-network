import {
	NodeConnectionTypes,
	type ILoadOptionsFunctions,
	type INodePropertyOptions,
	type INodeType,
	type INodeTypeDescription,
} from 'n8n-workflow';
import { middleNetworkProperties } from './generatedOperations';

interface ProbeLocation {
	id: string;
	city?: string;
	country?: string;
	continent?: string;
}

interface ProbesResponse {
	probes?: ProbeLocation[];
}

const CONTINENT_NAMES: Record<string, string> = {
	OC: 'Oceania',
	AS: 'Asia',
	ME: 'Middle East',
	EU: 'Europe',
	AF: 'Africa',
	NA: 'North America',
	SA: 'South America',
};

async function loadProbeRegions(
	context: ILoadOptionsFunctions,
	opts: { features?: string; label: string },
): Promise<INodePropertyOptions[]> {
	const options: INodePropertyOptions[] = [
		{
			name: 'All Locations (All)',
			value: 'all',
			description: `Test from every available ${opts.label} (within your plan tier cap)`,
		},
	];

	try {
		const response = (await context.helpers.httpRequest({
			method: 'GET',
			url: opts.features
				? `https://api.middle.network/v1/probes?features=${encodeURIComponent(opts.features)}`
				: 'https://api.middle.network/v1/probes',
			json: true,
		})) as ProbesResponse;

		const probes = Array.isArray(response?.probes) ? response.probes : [];
		const continents = [...new Set(probes.map((p) => p.continent).filter(Boolean) as string[])].sort();

		for (const code of continents) {
			const label = CONTINENT_NAMES[code] || code;
			options.push({
				name: `Region: ${label} (@${code})`,
				value: `@${code}`,
				description: `All ${opts.label}s in ${label}`,
			});
		}

		const sortedProbes = [...probes].sort((a, b) =>
			`${a.city || a.id} ${a.id}`.localeCompare(`${b.city || b.id} ${b.id}`, 'en', {
				sensitivity: 'base',
			}),
		);

		for (const p of sortedProbes) {
			const place = p.city ? `${p.city}${p.country ? ` (${p.country})` : ''}` : p.id;
			options.push({
				name: `${place} - ${p.id}`,
				value: p.id,
				description: opts.features ? 'VM probe location' : 'Global probe location',
			});
		}
	} catch {
		// If probe discovery is temporarily unreachable, keep the All Locations option available.
	}

	return options;
}

export class MiddleNetwork implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'middle.network',
		name: 'middleNetwork',
		icon: {
			light: 'file:middleNetwork.svg',
			dark: 'file:middleNetwork.dark.svg',
		},
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Run Domain Name System (DNS/DNSSEC), email deliverability (SPF/DKIM/DMARC/BIMI/MTA-STS/DANE/DNSBL), SSL/TLS & Post-Quantum Cryptography (PQC/ML-KEM/CBOM), website uptime, geo-blocking, security headers, bot verification, ping/traceroute/MTR, WHOIS/RDAP, BGP/ASN/RPKI, GeoIP, Certificate Transparency, and CIDR/JWT decoder checks with plain-English and technical results',
		defaults: {
			name: 'middle.network',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'middleNetworkApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.middle.network',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: middleNetworkProperties,
	};

	methods = {
		loadOptions: {
			async getProbeRegions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				return loadProbeRegions(this, { label: 'probe location' });
			},
			async getVmProbeRegions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				return loadProbeRegions(this, { features: 'raw-icmp', label: 'VM probe location' });
			},
		},
	};
}
