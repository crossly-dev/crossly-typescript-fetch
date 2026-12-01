export interface CreateCbxDisbursementRuleRequest {
	name: string;
	thresholdBaseUnits: any | null;
	distributeBps?: number;
	checkCadenceHours?: number;
	requireCoverageBps?: number;
	metric?: string;
	lookbackDays?: number;
	maxRecipients?: number;
}
export function CreateCbxDisbursementRuleRequestFromJSON(json: any): CreateCbxDisbursementRuleRequest {
	return CreateCbxDisbursementRuleRequestFromJSONTyped(json, false);
}
export function CreateCbxDisbursementRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxDisbursementRuleRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'thresholdBaseUnits': json['thresholdBaseUnits'],
		'distributeBps': json['distributeBps'] ?? undefined,
		'checkCadenceHours': json['checkCadenceHours'] ?? undefined,
		'requireCoverageBps': json['requireCoverageBps'] ?? undefined,
		'metric': json['metric'] ?? undefined,
		'lookbackDays': json['lookbackDays'] ?? undefined,
		'maxRecipients': json['maxRecipients'] ?? undefined,
	};
}
export function CreateCbxDisbursementRuleRequestToJSON(value?: CreateCbxDisbursementRuleRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'thresholdBaseUnits': value.thresholdBaseUnits,
		'distributeBps': value.distributeBps,
		'checkCadenceHours': value.checkCadenceHours,
		'requireCoverageBps': value.requireCoverageBps,
		'metric': value.metric,
		'lookbackDays': value.lookbackDays,
		'maxRecipients': value.maxRecipients,
	};
}
