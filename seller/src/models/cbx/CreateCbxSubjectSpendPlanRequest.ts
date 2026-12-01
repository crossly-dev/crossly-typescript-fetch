export interface CreateCbxSubjectSpendPlanRequest {
	baseUnits: any | null;
	excludeConnected?: boolean;
}
export function CreateCbxSubjectSpendPlanRequestFromJSON(json: any): CreateCbxSubjectSpendPlanRequest {
	return CreateCbxSubjectSpendPlanRequestFromJSONTyped(json, false);
}
export function CreateCbxSubjectSpendPlanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectSpendPlanRequest {
	if (json == null) return json;
	return {
		'baseUnits': json['baseUnits'],
		'excludeConnected': json['excludeConnected'] ?? undefined,
	};
}
export function CreateCbxSubjectSpendPlanRequestToJSON(value?: CreateCbxSubjectSpendPlanRequest | null): any {
	if (value == null) return value;
	return {
		'baseUnits': value.baseUnits,
		'excludeConnected': value.excludeConnected,
	};
}
