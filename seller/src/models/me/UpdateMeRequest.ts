export interface UpdateMeRequest {
	displayName?: string;
}
export function UpdateMeRequestFromJSON(json: any): UpdateMeRequest {
	return UpdateMeRequestFromJSONTyped(json, false);
}
export function UpdateMeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMeRequest {
	if (json == null) return json;
	return {
		'displayName': json['displayName'] ?? undefined,
	};
}
export function UpdateMeRequestToJSON(value?: UpdateMeRequest | null): any {
	if (value == null) return value;
	return {
		'displayName': value.displayName,
	};
}
