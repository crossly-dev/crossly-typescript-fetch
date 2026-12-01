export interface CreateCbxSubjectGrantResponseData {
	grantId?: string | null;
	duplicate: boolean;
}
export function CreateCbxSubjectGrantResponseDataFromJSON(json: any): CreateCbxSubjectGrantResponseData {
	return CreateCbxSubjectGrantResponseDataFromJSONTyped(json, false);
}
export function CreateCbxSubjectGrantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectGrantResponseData {
	if (json == null) return json;
	return {
		'grantId': json['grantId'] ?? undefined,
		'duplicate': json['duplicate'],
	};
}
export function CreateCbxSubjectGrantResponseDataToJSON(value?: CreateCbxSubjectGrantResponseData | null): any {
	if (value == null) return value;
	return {
		'grantId': value.grantId,
		'duplicate': value.duplicate,
	};
}
