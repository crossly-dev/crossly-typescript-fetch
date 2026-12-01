export interface GetGameHuntBuildResponseDataProblemsItem {
	objectId?: any | null;
	message: string;
}
export function GetGameHuntBuildResponseDataProblemsItemFromJSON(json: any): GetGameHuntBuildResponseDataProblemsItem {
	return GetGameHuntBuildResponseDataProblemsItemFromJSONTyped(json, false);
}
export function GetGameHuntBuildResponseDataProblemsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponseDataProblemsItem {
	if (json == null) return json;
	return {
		'objectId': json['objectId'] ?? undefined,
		'message': json['message'],
	};
}
export function GetGameHuntBuildResponseDataProblemsItemToJSON(value?: GetGameHuntBuildResponseDataProblemsItem | null): any {
	if (value == null) return value;
	return {
		'objectId': value.objectId,
		'message': value.message,
	};
}
