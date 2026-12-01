export interface UpdateBulkBatchRequestOptionsPriceRule {
	kind: string;
	pct?: number;
}
export function UpdateBulkBatchRequestOptionsPriceRuleFromJSON(json: any): UpdateBulkBatchRequestOptionsPriceRule {
	return UpdateBulkBatchRequestOptionsPriceRuleFromJSONTyped(json, false);
}
export function UpdateBulkBatchRequestOptionsPriceRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBulkBatchRequestOptionsPriceRule {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'pct': json['pct'] ?? undefined,
	};
}
export function UpdateBulkBatchRequestOptionsPriceRuleToJSON(value?: UpdateBulkBatchRequestOptionsPriceRule | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'pct': value.pct,
	};
}
