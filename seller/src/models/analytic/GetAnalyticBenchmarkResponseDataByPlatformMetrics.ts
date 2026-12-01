export interface GetAnalyticBenchmarkResponseDataByPlatformMetrics {
	medianDaysToSell?: { [key: string]: any; } | null;
	takeRate?: { [key: string]: any; } | null;
	sellThrough90d?: { [key: string]: any; } | null;
	offerDiscount?: { [key: string]: any; } | null;
}
export function GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSON(json: any): GetAnalyticBenchmarkResponseDataByPlatformMetrics {
	return GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSONTyped(json, false);
}
export function GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponseDataByPlatformMetrics {
	if (json == null) return json;
	return {
		'medianDaysToSell': json['medianDaysToSell'] ?? undefined,
		'takeRate': json['takeRate'] ?? undefined,
		'sellThrough90d': json['sellThrough90d'] ?? undefined,
		'offerDiscount': json['offerDiscount'] ?? undefined,
	};
}
export function GetAnalyticBenchmarkResponseDataByPlatformMetricsToJSON(value?: GetAnalyticBenchmarkResponseDataByPlatformMetrics | null): any {
	if (value == null) return value;
	return {
		'medianDaysToSell': value.medianDaysToSell,
		'takeRate': value.takeRate,
		'sellThrough90d': value.sellThrough90d,
		'offerDiscount': value.offerDiscount,
	};
}
