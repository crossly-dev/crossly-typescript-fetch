export interface CreatePlatformAccountDisconnectResponse {
	archived: number;
}
export function CreatePlatformAccountDisconnectResponseFromJSON(json: any): CreatePlatformAccountDisconnectResponse {
	return CreatePlatformAccountDisconnectResponseFromJSONTyped(json, false);
}
export function CreatePlatformAccountDisconnectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountDisconnectResponse {
	if (json == null) return json;
	return {
		'archived': json['archived'],
	};
}
export function CreatePlatformAccountDisconnectResponseToJSON(value?: CreatePlatformAccountDisconnectResponse | null): any {
	if (value == null) return value;
	return {
		'archived': value.archived,
	};
}
