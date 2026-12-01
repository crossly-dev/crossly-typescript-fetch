export interface GetAnalyticAutomationByWorkflowIdResponseWorkflowCost {
	/** Boost fees on the attributed sales of listings this workflow boosted (rate × sale price), cents. */
	adSpendCents: number;
	/** Crossly credits the workflow spent. Null: workflow runs are not metered in credits today. */
	credits?: number | null;
}
export function GetAnalyticAutomationByWorkflowIdResponseWorkflowCostFromJSON(json: any): GetAnalyticAutomationByWorkflowIdResponseWorkflowCost {
	return GetAnalyticAutomationByWorkflowIdResponseWorkflowCostFromJSONTyped(json, false);
}
export function GetAnalyticAutomationByWorkflowIdResponseWorkflowCostFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationByWorkflowIdResponseWorkflowCost {
	if (json == null) return json;
	return {
		'adSpendCents': json['adSpendCents'],
		'credits': json['credits'] ?? undefined,
	};
}
export function GetAnalyticAutomationByWorkflowIdResponseWorkflowCostToJSON(value?: GetAnalyticAutomationByWorkflowIdResponseWorkflowCost | null): any {
	if (value == null) return value;
	return {
		'adSpendCents': value.adSpendCents,
		'credits': value.credits,
	};
}
