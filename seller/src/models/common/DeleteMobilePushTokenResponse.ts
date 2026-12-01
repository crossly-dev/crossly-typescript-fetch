export interface DeleteMobilePushTokenResponse {
	ok: boolean;
	removed: number;
}
export function DeleteMobilePushTokenResponseFromJSON(json: any): DeleteMobilePushTokenResponse {
	return DeleteMobilePushTokenResponseFromJSONTyped(json, false);
}
export function DeleteMobilePushTokenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteMobilePushTokenResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'removed': json['removed'],
	};
}
export function DeleteMobilePushTokenResponseToJSON(value?: DeleteMobilePushTokenResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'removed': value.removed,
	};
}
