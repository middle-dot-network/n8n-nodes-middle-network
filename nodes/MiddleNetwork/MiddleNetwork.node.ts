import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { middleNetworkProperties } from './generatedOperations';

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
			'Run DNS, email authentication (SPF, DKIM, DMARC, blacklists), WHOIS/RDAP, ASN, certificate transparency, and network decoder checks with plain-English and technical results',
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
}
