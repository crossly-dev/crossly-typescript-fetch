export interface CreateCbxSubjectStakeRequest {
	baseUnits: any | null;
}
export function CreateCbxSubjectStakeRequestFromJSON(json: any): CreateCbxSubjectStakeRequest {
	return CreateCbxSubjectStakeRequestFromJSONTyped(json, false);
}
export function CreateCbxSubjectStakeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectStakeRequest {
	if (json == null) return json;
	return {
		'baseUnits': json['baseUnits'],
	};
}
export function CreateCbxSubjectStakeRequestToJSON(value?: CreateCbxSubjectStakeRequest | null): any {
	if (value == null) return value;
	return {
		'baseUnits': value.baseUnits,
	};
}
