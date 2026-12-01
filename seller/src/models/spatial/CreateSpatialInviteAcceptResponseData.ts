export interface CreateSpatialInviteAcceptResponseData {
	sceneId: string;
	role: string;
}
export function CreateSpatialInviteAcceptResponseDataFromJSON(json: any): CreateSpatialInviteAcceptResponseData {
	return CreateSpatialInviteAcceptResponseDataFromJSONTyped(json, false);
}
export function CreateSpatialInviteAcceptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialInviteAcceptResponseData {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'role': json['role'],
	};
}
export function CreateSpatialInviteAcceptResponseDataToJSON(value?: CreateSpatialInviteAcceptResponseData | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'role': value.role,
	};
}
