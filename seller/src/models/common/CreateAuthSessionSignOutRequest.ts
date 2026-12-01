export interface CreateAuthSessionSignOutRequest {
	sessionIds: Array<string>;
}
export function CreateAuthSessionSignOutRequestFromJSON(json: any): CreateAuthSessionSignOutRequest {
	return CreateAuthSessionSignOutRequestFromJSONTyped(json, false);
}
export function CreateAuthSessionSignOutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAuthSessionSignOutRequest {
	if (json == null) return json;
	return {
		'sessionIds': json['sessionIds'],
	};
}
export function CreateAuthSessionSignOutRequestToJSON(value?: CreateAuthSessionSignOutRequest | null): any {
	if (value == null) return value;
	return {
		'sessionIds': value.sessionIds,
	};
}
