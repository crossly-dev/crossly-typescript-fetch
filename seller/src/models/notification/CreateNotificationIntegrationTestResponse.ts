export interface CreateNotificationIntegrationTestResponse {
	ok: boolean;
	status: number;
}
export function CreateNotificationIntegrationTestResponseFromJSON(json: any): CreateNotificationIntegrationTestResponse {
	return CreateNotificationIntegrationTestResponseFromJSONTyped(json, false);
}
export function CreateNotificationIntegrationTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNotificationIntegrationTestResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'status': json['status'],
	};
}
export function CreateNotificationIntegrationTestResponseToJSON(value?: CreateNotificationIntegrationTestResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'status': value.status,
	};
}
