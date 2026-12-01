export interface CreateWorldCrewJoinRequest {
	code: string;
}
export function CreateWorldCrewJoinRequestFromJSON(json: any): CreateWorldCrewJoinRequest {
	return CreateWorldCrewJoinRequestFromJSONTyped(json, false);
}
export function CreateWorldCrewJoinRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewJoinRequest {
	if (json == null) return json;
	return {
		'code': json['code'],
	};
}
export function CreateWorldCrewJoinRequestToJSON(value?: CreateWorldCrewJoinRequest | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
	};
}
