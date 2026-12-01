export interface CreateDetectedEventRuleResponseDataTarget {
	pick: string;
	margin?: number;
}
export function CreateDetectedEventRuleResponseDataTargetFromJSON(json: any): CreateDetectedEventRuleResponseDataTarget {
	return CreateDetectedEventRuleResponseDataTargetFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleResponseDataTargetFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleResponseDataTarget {
	if (json == null) return json;
	return {
		'pick': json['pick'],
		'margin': json['margin'] ?? undefined,
	};
}
export function CreateDetectedEventRuleResponseDataTargetToJSON(value?: CreateDetectedEventRuleResponseDataTarget | null): any {
	if (value == null) return value;
	return {
		'pick': value.pick,
		'margin': value.margin,
	};
}
