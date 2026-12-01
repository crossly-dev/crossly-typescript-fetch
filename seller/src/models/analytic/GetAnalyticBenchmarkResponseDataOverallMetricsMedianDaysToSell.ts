export interface GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell {
	/** The seller's own value (a fraction 0-1, or days). */
	value: number;
	/** How many observations the value is over (listings, sales or offers). */
	n: number;
	/** Null when the cohort is under the k-anonymity floor (hidden). */
	peers?: { [key: string]: any; } | null;
	/** 0-100: the share of the cohort this seller does better than. Null when hidden. */
	betterThanPct?: number | null;
	standing?: GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellStandingEnum;
}
export enum GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellStandingEnum {
	Top = 'top',
	Above = 'above',
	Below = 'below',
	Bottom = 'bottom'
}
export function GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSON(json: any): GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell {
	return GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSONTyped(json, false);
}
export function GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell {
	if (json == null) return json;
	return {
		'value': json['value'],
		'n': json['n'],
		'peers': json['peers'] ?? undefined,
		'betterThanPct': json['betterThanPct'] ?? undefined,
		'standing': json['standing'] ?? undefined,
	};
}
export function GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellToJSON(value?: GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'n': value.n,
		'peers': value.peers,
		'betterThanPct': value.betterThanPct,
		'standing': value.standing,
	};
}
