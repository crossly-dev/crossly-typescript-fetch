export interface CreateWorldConventionApplyResponseData {
	applied: boolean;
}
export function CreateWorldConventionApplyResponseDataFromJSON(json: any): CreateWorldConventionApplyResponseData {
	return CreateWorldConventionApplyResponseDataFromJSONTyped(json, false);
}
export function CreateWorldConventionApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionApplyResponseData {
	if (json == null) return json;
	return {
		'applied': json['applied'],
	};
}
export function CreateWorldConventionApplyResponseDataToJSON(value?: CreateWorldConventionApplyResponseData | null): any {
	if (value == null) return value;
	return {
		'applied': value.applied,
	};
}
