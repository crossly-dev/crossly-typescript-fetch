/** The rendered request and the response: the custom webhook's (the seller's own endpoint) only. */
export interface CreateCrmIntegrationTestResponseDataLog {
	status: string;
	request?: string | null;
	response?: string | null;
}
export function CreateCrmIntegrationTestResponseDataLogFromJSON(json: any): CreateCrmIntegrationTestResponseDataLog {
	return CreateCrmIntegrationTestResponseDataLogFromJSONTyped(json, false);
}
export function CreateCrmIntegrationTestResponseDataLogFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationTestResponseDataLog {
	if (json == null) return json;
	return {
		'status': json['status'],
		'request': json['request'] ?? undefined,
		'response': json['response'] ?? undefined,
	};
}
export function CreateCrmIntegrationTestResponseDataLogToJSON(value?: CreateCrmIntegrationTestResponseDataLog | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'request': value.request,
		'response': value.response,
	};
}
