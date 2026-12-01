export interface UpdateTeamRequest {
	scopes: Array<string>;
}
export function UpdateTeamRequestFromJSON(json: any): UpdateTeamRequest {
	return UpdateTeamRequestFromJSONTyped(json, false);
}
export function UpdateTeamRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamRequest {
	if (json == null) return json;
	return {
		'scopes': json['scopes'],
	};
}
export function UpdateTeamRequestToJSON(value?: UpdateTeamRequest | null): any {
	if (value == null) return value;
	return {
		'scopes': value.scopes,
	};
}
