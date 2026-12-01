export interface ListDetectedEventRulesItemTarget {
	pick: string;
	margin?: number;
}
export function ListDetectedEventRulesItemTargetFromJSON(json: any): ListDetectedEventRulesItemTarget {
	return ListDetectedEventRulesItemTargetFromJSONTyped(json, false);
}
export function ListDetectedEventRulesItemTargetFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventRulesItemTarget {
	if (json == null) return json;
	return {
		'pick': json['pick'],
		'margin': json['margin'] ?? undefined,
	};
}
export function ListDetectedEventRulesItemTargetToJSON(value?: ListDetectedEventRulesItemTarget | null): any {
	if (value == null) return value;
	return {
		'pick': value.pick,
		'margin': value.margin,
	};
}
