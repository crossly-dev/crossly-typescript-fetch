export interface GetWorldExperienceModerationResponseDataScanAssetFindings {
	path: string;
	reason: string;
}
export function GetWorldExperienceModerationResponseDataScanAssetFindingsFromJSON(json: any): GetWorldExperienceModerationResponseDataScanAssetFindings {
	return GetWorldExperienceModerationResponseDataScanAssetFindingsFromJSONTyped(json, false);
}
export function GetWorldExperienceModerationResponseDataScanAssetFindingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataScanAssetFindings {
	if (json == null) return json;
	return {
		'path': json['path'],
		'reason': json['reason'],
	};
}
export function GetWorldExperienceModerationResponseDataScanAssetFindingsToJSON(value?: GetWorldExperienceModerationResponseDataScanAssetFindings | null): any {
	if (value == null) return value;
	return {
		'path': value.path,
		'reason': value.reason,
	};
}
