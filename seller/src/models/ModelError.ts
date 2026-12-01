import { ErrorError, ErrorErrorFromJSON, ErrorErrorToJSON } from './common/ErrorError.ts';
/** Every 4xx and 5xx from this API. */
export interface ModelError {
	error: ErrorError;
	/** Thread this back to server logs when reporting a problem. */
	correlationId?: string;
}
export function ModelErrorFromJSON(json: any): ModelError {
	return ModelErrorFromJSONTyped(json, false);
}
export function ModelErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ModelError {
	if (json == null) return json;
	return {
		'error': ErrorErrorFromJSON(json['error']),
		'correlationId': json['correlationId'] ?? undefined,
	};
}
export function ModelErrorToJSON(value?: ModelError | null): any {
	if (value == null) return value;
	return {
		'error': ErrorErrorToJSON(value.error),
		'correlationId': value.correlationId,
	};
}
