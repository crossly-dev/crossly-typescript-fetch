export interface CreateMarketplaceAdRuleRunResponseDataSummary {
	matched: number;
	enrolled: number;
	removed: number;
	skippedMargin: number;
	failed: number;
	error?: string | null;
}
export function CreateMarketplaceAdRuleRunResponseDataSummaryFromJSON(json: any): CreateMarketplaceAdRuleRunResponseDataSummary {
	return CreateMarketplaceAdRuleRunResponseDataSummaryFromJSONTyped(json, false);
}
export function CreateMarketplaceAdRuleRunResponseDataSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRunResponseDataSummary {
	if (json == null) return json;
	return {
		'matched': json['matched'],
		'enrolled': json['enrolled'],
		'removed': json['removed'],
		'skippedMargin': json['skippedMargin'],
		'failed': json['failed'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateMarketplaceAdRuleRunResponseDataSummaryToJSON(value?: CreateMarketplaceAdRuleRunResponseDataSummary | null): any {
	if (value == null) return value;
	return {
		'matched': value.matched,
		'enrolled': value.enrolled,
		'removed': value.removed,
		'skippedMargin': value.skippedMargin,
		'failed': value.failed,
		'error': value.error,
	};
}
