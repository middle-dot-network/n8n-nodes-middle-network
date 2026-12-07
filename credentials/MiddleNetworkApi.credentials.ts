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
			hint: 'Get a free key at <a href="https://middle.network/account/api-keys/" target="_blank">middle.network/account/api-keys</a> (sign in with Google, Microsoft, Apple, GitHub, or email code). Verified via GET /v1/key with no quota cost.',
			description:
				'Your middle.network Bearer API key (starts with mn_live_). Free self-serve keys include 1,000 cost units per UTC day.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey.trim().replace(/^Bearer\\s+/i, "")}}',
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
