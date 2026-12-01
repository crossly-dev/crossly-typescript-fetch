export interface CreateFieldRulePreviewRequestRulesConditions {
	match?: CreateFieldRulePreviewRequestRulesConditionsMatchEnum;
	items?: Array<{ [key: string]: any; }>;
}
export enum CreateFieldRulePreviewRequestRulesConditionsMatchEnum {
	All = 'all',
	Any = 'any'
}
export function CreateFieldRulePreviewRequestRulesConditionsFromJSON(json: any): CreateFieldRulePreviewRequestRulesConditions {
	return CreateFieldRulePreviewRequestRulesConditionsFromJSONTyped(json, false);
}
export function CreateFieldRulePreviewRequestRulesConditionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewRequestRulesConditions {
	if (json == null) return json;
	return {
		'match': json['match'] ?? undefined,
		'items': json['items'] ?? undefined,
	};
}
export function CreateFieldRulePreviewRequestRulesConditionsToJSON(value?: CreateFieldRulePreviewRequestRulesConditions | null): any {
	if (value == null) return value;
	return {
		'match': value.match,
		'items': value.items,
	};
}
