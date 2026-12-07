import {
	NodeApiError,
	NodeOperationError,
	type IDataObject,
	type IExecuteSingleFunctions,
	type IHttpRequestOptions,
	type IN8nHttpFullResponse,
	type INodeExecutionData,
	type JsonObject,
} from 'n8n-workflow';

interface MiddleNetworkErrorBody {
	error?: string;
	why?: string;
	hint?: string;
	upgradeUrl?: string;
	suggest?: string[];
	status?: string;
	summary?: { plain?: string; tech?: string };
	data?: { failure?: { label?: string; next?: string } };
	errors?: Array<{ path?: string; message?: string }>;
}

const STATUS_MESSAGES: Record<number, string> = {
	400: 'Invalid input parameters',
	401: 'Invalid or revoked middle.network API key',
	402: 'Quota or credits required',
	403: 'Access denied by middle.network API',
	413: 'Input payload too large',
	429: 'middle.network rate limit reached',
};

function parseBody(raw: unknown): MiddleNetworkErrorBody | null {
	if (!raw) return null;
	if (typeof raw === 'string') {
		try {
			const parsed = JSON.parse(raw);
			return parsed && typeof parsed === 'object' ? (parsed as MiddleNetworkErrorBody) : null;
		} catch {
			return null;
		}
	}
	return typeof raw === 'object' ? (raw as MiddleNetworkErrorBody) : null;
}

/**
 * Unwraps full responses on 2xx and turns 4xx/5xx API replies into clear NodeApiError messages
 * driven by the server's error payload.
 */
export async function handleMiddleNetworkResponse(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	const statusCode = response.statusCode ?? 200;

	if (statusCode >= 400) {
		const body = parseBody(response.body);
		const headers = (response.headers || {}) as Record<string, unknown>;
		const retryAfter = headers['retry-after'] ?? headers['ratelimit-reset'];

		const parts: string[] = [];
		const toolSummary = body?.summary?.plain || body?.summary?.tech;
		if (body?.error) {
			parts.push(body.error);
		} else if (toolSummary) {
			parts.push(toolSummary);
		} else if (typeof response.body === 'string' && response.body.trim()) {
			parts.push(response.body.trim().slice(0, 300));
		}

		if (Array.isArray(body?.errors) && body.errors.length > 0) {
			const details = body.errors
				.map((e) => (e.path ? `${e.path}: ${e.message || 'invalid'}` : e.message || 'invalid'))
				.join('; ');
			if (details && !parts.includes(details)) {
				parts.push(details);
			}
		}

		if (body?.why && !parts.some((p) => p.includes(body.why!))) {
			parts.push(body.why);
		}
		if (Array.isArray(body?.suggest) && body.suggest.length > 0) {
			const joined = body.suggest.join(', ');
			if (!parts.some((p) => p.includes(body.suggest![0]))) {
				parts.push(`Suggestions: ${joined}`);
			}
		}
		if (body?.hint) {
			parts.push(body.hint);
		} else if (body?.data?.failure?.next) {
			parts.push(body.data.failure.next);
		}
		if (body?.upgradeUrl) {
			parts.push(`Manage plan or limits: ${body.upgradeUrl}`);
		}
		if (statusCode === 429 && retryAfter != null && String(retryAfter).trim() !== '') {
			parts.push(`Try again in ${String(retryAfter).trim()} seconds.`);
		}

		const failureLabel = body?.status === 'error' ? body?.data?.failure?.label : undefined;
		const message =
			(statusCode === 400 && failureLabel) ||
			STATUS_MESSAGES[statusCode] ||
			(statusCode >= 500
				? 'middle.network API temporarily unavailable'
				: `middle.network API returned HTTP ${statusCode}`);

		const description = parts.join(' ') || `HTTP ${statusCode} ${response.statusMessage || ''}`.trim();

		throw new NodeApiError(
			this.getNode(),
			{
				statusCode,
				body: response.body as JsonObject,
			} as JsonObject,
			{
				message,
				description,
				httpCode: String(statusCode),
			},
		);
	}

	let payload: unknown = response.body;
	if (typeof payload === 'string') {
		const trimmed = payload.trim();
		if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
			try {
				payload = JSON.parse(trimmed);
			} catch {
				// Keep raw string fallback when body is not valid JSON.
			}
		}
	}
	const pairedItem = items[0]?.pairedItem;

	if (Array.isArray(payload)) {
		return payload.map((entry) => ({
			json: (entry && typeof entry === 'object' ? entry : { value: entry }) as IDataObject,
			...(pairedItem !== undefined ? { pairedItem } : {}),
		}));
	}

	const json = (
		payload && typeof payload === 'object' ? payload : { value: payload }
	) as IDataObject;

	return [
		{
			json,
			...(pairedItem !== undefined ? { pairedItem } : {}),
		},
	];
}

/**
 * Prepares POST /v1/tools/dmarc-reports requests so users can pass either an n8n binary
 * attachment (.xml, .gz, .xml.gz, or .zip), raw pasted XML, or a base64 file string.
 */
export async function prepareDmarcReportRequest(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	return prepareReportFileRequest.call(this, requestOptions, {
		modeParam: 'dmarcInputMode',
		textLabel: 'DMARC XML text',
	});
}

/**
 * Prepares POST /v1/tools/tls-rpt-reports requests so users can pass either an n8n binary
 * attachment (.json, .json.gz, .gz, or .zip), raw pasted JSON, or a base64 file string.
 */
export async function prepareTlsRptReportRequest(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	return prepareReportFileRequest.call(this, requestOptions, {
		modeParam: 'tlsRptInputMode',
		textLabel: 'TLS-RPT JSON text',
	});
}

async function prepareReportFileRequest(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
	opts: { modeParam: string; textLabel: string },
): Promise<IHttpRequestOptions> {
	const inputMode = (this.getNodeParameter(opts.modeParam, 'binary') as string) || 'binary';
	const input: IDataObject = {};

	if (inputMode === 'binary') {
		const binaryPropertyName = (
			(this.getNodeParameter('binaryPropertyName', 'data') as string) || 'data'
		).trim();
		const binaryData = this.helpers.assertBinaryData(binaryPropertyName);
		const buffer = await this.helpers.getBinaryDataBuffer(binaryPropertyName);
		input.file = buffer.toString('base64');
		if (binaryData.fileName) {
			input.filename = binaryData.fileName;
		}
	} else if (inputMode === 'base64') {
		const file = String(this.getNodeParameter('file', '') || '').trim();
		if (!file) {
			throw new NodeOperationError(
				this.getNode(),
				'Base64 file data is required when Input Mode is Base64 File String.',
			);
		}
		input.file = file;
		const filename = String(this.getNodeParameter('filename', '') || '').trim();
		if (filename) input.filename = filename;
	} else {
		const text = String(this.getNodeParameter('text', '') || '').trim();
		if (!text) {
			throw new NodeOperationError(
				this.getNode(),
				`${opts.textLabel} is required when Input Mode is Raw Text.`,
			);
		}
		input.text = text;
	}

	requestOptions.body = { input };
	return requestOptions;
}
