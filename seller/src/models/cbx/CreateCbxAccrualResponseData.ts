export interface CreateCbxAccrualResponseData {
	duplicate: boolean;
	sourceExternalId?: string | null;
}
export function CreateCbxAccrualResponseDataFromJSON(json: any): CreateCbxAccrualResponseData {
	return CreateCbxAccrualResponseDataFromJSONTyped(json, false);
}
export function CreateCbxAccrualResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualResponseData {
	if (json == null) return json;
	return {
		'duplicate': json['duplicate'],
		'sourceExternalId': json['sourceExternalId'] ?? undefined,
	};
}
export function CreateCbxAccrualResponseDataToJSON(value?: CreateCbxAccrualResponseData | null): any {
	if (value == null) return value;
	return {
		'duplicate': value.duplicate,
		'sourceExternalId': value.sourceExternalId,
	};
}
