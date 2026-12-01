export interface CreateIntegrationSlackTestResponse {
	ok: boolean;
	channelName?: string | null;
}
export function CreateIntegrationSlackTestResponseFromJSON(json: any): CreateIntegrationSlackTestResponse {
	return CreateIntegrationSlackTestResponseFromJSONTyped(json, false);
}
export function CreateIntegrationSlackTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationSlackTestResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'channelName': json['channelName'] ?? undefined,
	};
}
export function CreateIntegrationSlackTestResponseToJSON(value?: CreateIntegrationSlackTestResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'channelName': value.channelName,
	};
}
