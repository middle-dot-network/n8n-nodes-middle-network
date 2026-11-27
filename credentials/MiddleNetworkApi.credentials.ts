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
			displayName:
				'How to get your free API key:<br>1. Sign in at <a href="https://middle.network/account/api-keys/" target="_blank">middle.network/account/api-keys</a> (Google, Microsoft, Apple, GitHub, or a one-time email code).<br>2. Click <b>Create key</b> and copy your <code>mn_live_...</code> token (shown once).<br>3. Paste it below and click <b>Save</b>. n8n verifies it via <code>GET /v1/key</code> without using daily quota.',
			name: 'setupGuide',
			type: 'notice',
			default: '',
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			placeholder: 'mn_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
			hint: 'Create or revoke keys anytime at <a href="https://middle.network/account/api-keys/" target="_blank">middle.network/account/api-keys</a>',
			description:
				'Your middle.network Bearer API key (starts with mn_live_). Free self-serve keys include 3,000 cost units per UTC day.',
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
