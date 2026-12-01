export interface CreateWorldExperiencePlaceStudioInsertAssetRequest {
	assetId: string;
	parentPath?: string;
}
export function CreateWorldExperiencePlaceStudioInsertAssetRequestFromJSON(json: any): CreateWorldExperiencePlaceStudioInsertAssetRequest {
	return CreateWorldExperiencePlaceStudioInsertAssetRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioInsertAssetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioInsertAssetRequest {
	if (json == null) return json;
	return {
		'assetId': json['assetId'],
		'parentPath': json['parentPath'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceStudioInsertAssetRequestToJSON(value?: CreateWorldExperiencePlaceStudioInsertAssetRequest | null): any {
	if (value == null) return value;
	return {
		'assetId': value.assetId,
		'parentPath': value.parentPath,
	};
}
