export interface GetAnalyticDashboardResponseSellThroughCohortPrev {
	rate?: number | null;
	n: number;
}
export function GetAnalyticDashboardResponseSellThroughCohortPrevFromJSON(json: any): GetAnalyticDashboardResponseSellThroughCohortPrev {
	return GetAnalyticDashboardResponseSellThroughCohortPrevFromJSONTyped(json, false);
}
export function GetAnalyticDashboardResponseSellThroughCohortPrevFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseSellThroughCohortPrev {
	if (json == null) return json;
	return {
		'rate': json['rate'] ?? undefined,
		'n': json['n'],
	};
}
export function GetAnalyticDashboardResponseSellThroughCohortPrevToJSON(value?: GetAnalyticDashboardResponseSellThroughCohortPrev | null): any {
	if (value == null) return value;
	return {
		'rate': value.rate,
		'n': value.n,
	};
}
