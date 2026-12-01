export interface CreateWorldCrewJoinResponseData {
	joined: boolean;
}
export function CreateWorldCrewJoinResponseDataFromJSON(json: any): CreateWorldCrewJoinResponseData {
	return CreateWorldCrewJoinResponseDataFromJSONTyped(json, false);
}
export function CreateWorldCrewJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewJoinResponseData {
	if (json == null) return json;
	return {
		'joined': json['joined'],
	};
}
export function CreateWorldCrewJoinResponseDataToJSON(value?: CreateWorldCrewJoinResponseData | null): any {
	if (value == null) return value;
	return {
		'joined': value.joined,
	};
}
