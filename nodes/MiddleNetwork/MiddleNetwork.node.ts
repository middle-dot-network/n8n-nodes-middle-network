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
	vm?: boolean;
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
			'Run DNS, email authentication (SPF, DKIM, DMARC, blacklists), WHOIS/RDAP, ASN, certificate, decoder, and Pro website/network probe checks',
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
				const options: INodePropertyOptions[] = [
					{
						name: 'All Locations (All)',
						value: 'all',
						description: 'Test from every available probe location (within your plan tier cap)',
					},
				];

				try {
					const response = (await this.helpers.httpRequest({
						method: 'GET',
						url: 'https://api.middle.network/v1/probes',
						json: true,
					})) as ProbesResponse;

					const probes = Array.isArray(response?.probes) ? response.probes : [];
					const continents = [...new Set(probes.map((p) => p.continent).filter(Boolean) as string[])].sort();

					for (const code of continents) {
						const label = CONTINENT_NAMES[code] || code;
						options.push({
							name: `Region: ${label} (@${code})`,
							value: `@${code}`,
							description: `All probe locations in ${label}`,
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
							description: p.vm
								? 'Full VM probe (supports ICMP ping, traceroute, MTR, and MTU)'
								: 'Global DNS, HTTP, and TCP probe location',
						});
					}
				} catch {
					// If probe discovery is temporarily unreachable, keep the All Locations option available.
				}

				return options;
			},
		},
	};
}
