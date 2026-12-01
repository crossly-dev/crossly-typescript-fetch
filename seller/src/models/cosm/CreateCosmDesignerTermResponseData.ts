export interface CreateCosmDesignerTermResponseData {
	policyId: string;
	version: number;
}
export function CreateCosmDesignerTermResponseDataFromJSON(json: any): CreateCosmDesignerTermResponseData {
	return CreateCosmDesignerTermResponseDataFromJSONTyped(json, false);
}
export function CreateCosmDesignerTermResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerTermResponseData {
	if (json == null) return json;
	return {
		'policyId': json['policyId'],
		'version': json['version'],
	};
}
export function CreateCosmDesignerTermResponseDataToJSON(value?: CreateCosmDesignerTermResponseData | null): any {
	if (value == null) return value;
	return {
		'policyId': value.policyId,
		'version': value.version,
	};
}
