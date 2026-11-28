import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class MiddleNetworkApi implements ICredentialType {
	name = 'middleNetworkApi';

	displayName = 'middle.network API';

	icon: Icon = {
		light: 'file:middleNetwork.svg',
		dark: 'file:middleNetwork.dark.svg',
	};

	documentationUrl = 'https://middle.network/developers/#auth';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			placeholder: 'mn_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
			hint: 'Get a free key at <a href="https://middle.network/account/api-keys/" target="_blank">middle.network/account/api-keys</a>. Free keys include all passive DNS, email, WHOIS/RDAP, ASN, and decoder tools; Pro and Team plans unlock [Pro] active website, TLS, SMTP, and network probe tools (<a href="https://middle.network/pricing/" target="_blank">pricing</a> · <a href="https://middle.network/developers/" target="_blank">API docs</a>).',
			description:
				'Your middle.network Bearer API key (starts with mn_live_). Free keys include passive checks (1,000 cost units/day); Pro and Team plans unlock [Pro] active website and network probe operations.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.middle.network',
			url: '/v1/key',
			method: 'GET',
		},
	};
}
