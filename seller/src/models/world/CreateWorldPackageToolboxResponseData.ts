export interface CreateWorldPackageToolboxResponseData {
	toolboxAssetId: string;
}
export function CreateWorldPackageToolboxResponseDataFromJSON(json: any): CreateWorldPackageToolboxResponseData {
	return CreateWorldPackageToolboxResponseDataFromJSONTyped(json, false);
}
export function CreateWorldPackageToolboxResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageToolboxResponseData {
	if (json == null) return json;
	return {
		'toolboxAssetId': json['toolboxAssetId'],
	};
}
export function CreateWorldPackageToolboxResponseDataToJSON(value?: CreateWorldPackageToolboxResponseData | null): any {
	if (value == null) return value;
	return {
		'toolboxAssetId': value.toolboxAssetId,
	};
}
