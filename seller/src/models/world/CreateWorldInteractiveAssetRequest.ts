export interface CreateWorldInteractiveAssetRequest {
	kind: string;
	dataBase64: string;
	purpose?: CreateWorldInteractiveAssetRequestPurposeEnum;
}
export enum CreateWorldInteractiveAssetRequestPurposeEnum {
	Product = 'product',
	Game = 'game'
}
export function CreateWorldInteractiveAssetRequestFromJSON(json: any): CreateWorldInteractiveAssetRequest {
	return CreateWorldInteractiveAssetRequestFromJSONTyped(json, false);
}
export function CreateWorldInteractiveAssetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveAssetRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'dataBase64': json['dataBase64'],
		'purpose': json['purpose'] ?? undefined,
	};
}
export function CreateWorldInteractiveAssetRequestToJSON(value?: CreateWorldInteractiveAssetRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'dataBase64': value.dataBase64,
		'purpose': value.purpose,
	};
}
