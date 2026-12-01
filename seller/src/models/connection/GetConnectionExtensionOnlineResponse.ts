export interface GetConnectionExtensionOnlineResponse {
	online: boolean;
}
export function GetConnectionExtensionOnlineResponseFromJSON(json: any): GetConnectionExtensionOnlineResponse {
	return GetConnectionExtensionOnlineResponseFromJSONTyped(json, false);
}
export function GetConnectionExtensionOnlineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionExtensionOnlineResponse {
	if (json == null) return json;
	return {
		'online': json['online'],
	};
}
export function GetConnectionExtensionOnlineResponseToJSON(value?: GetConnectionExtensionOnlineResponse | null): any {
	if (value == null) return value;
	return {
		'online': value.online,
	};
}
