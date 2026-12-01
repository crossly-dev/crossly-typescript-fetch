export interface UpdateBulkBatchRequestOptionsPricingRule {
	percentOfMarket?: number;
	floorCents?: number;
	ceilingCents?: number;
	roundToCents?: number;
	bands?: Array<{ [key: string]: any; }>;
}
export function UpdateBulkBatchRequestOptionsPricingRuleFromJSON(json: any): UpdateBulkBatchRequestOptionsPricingRule {
	return UpdateBulkBatchRequestOptionsPricingRuleFromJSONTyped(json, false);
}
export function UpdateBulkBatchRequestOptionsPricingRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBulkBatchRequestOptionsPricingRule {
	if (json == null) return json;
	return {
		'percentOfMarket': json['percentOfMarket'] ?? undefined,
		'floorCents': json['floorCents'] ?? undefined,
		'ceilingCents': json['ceilingCents'] ?? undefined,
		'roundToCents': json['roundToCents'] ?? undefined,
		'bands': json['bands'] ?? undefined,
	};
}
export function UpdateBulkBatchRequestOptionsPricingRuleToJSON(value?: UpdateBulkBatchRequestOptionsPricingRule | null): any {
	if (value == null) return value;
	return {
		'percentOfMarket': value.percentOfMarket,
		'floorCents': value.floorCents,
		'ceilingCents': value.ceilingCents,
		'roundToCents': value.roundToCents,
		'bands': value.bands,
	};
}
