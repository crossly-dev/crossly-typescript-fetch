export interface GetWorldExperiencePlaceCollabOpResponseDataFramesBy {
	userId: string;
	name: string;
}
export function GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSON(json: any): GetWorldExperiencePlaceCollabOpResponseDataFramesBy {
	return GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabOpResponseDataFramesBy {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'name': json['name'],
	};
}
export function GetWorldExperiencePlaceCollabOpResponseDataFramesByToJSON(value?: GetWorldExperiencePlaceCollabOpResponseDataFramesBy | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
	};
}
