export interface CreateWorldSpaceRequestByUserIdResponseData {
	accepted: boolean;
}
export function CreateWorldSpaceRequestByUserIdResponseDataFromJSON(json: any): CreateWorldSpaceRequestByUserIdResponseData {
	return CreateWorldSpaceRequestByUserIdResponseDataFromJSONTyped(json, false);
}
export function CreateWorldSpaceRequestByUserIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRequestByUserIdResponseData {
	if (json == null) return json;
	return {
		'accepted': json['accepted'],
	};
}
export function CreateWorldSpaceRequestByUserIdResponseDataToJSON(value?: CreateWorldSpaceRequestByUserIdResponseData | null): any {
	if (value == null) return value;
	return {
		'accepted': value.accepted,
	};
}
