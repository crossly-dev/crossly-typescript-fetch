import { GetAnalyticBenchmarkResponseDataByPlatformMetrics, GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSON, GetAnalyticBenchmarkResponseDataByPlatformMetricsToJSON } from './GetAnalyticBenchmarkResponseDataByPlatformMetrics.ts';
export interface GetAnalyticBenchmarkResponseDataByPlatform {
	/** A platform id, or `*` for every platform. */
	platform: string;
	/** A top-level category, or `*` for every category. */
	category: string;
	metrics: GetAnalyticBenchmarkResponseDataByPlatformMetrics;
}
export function GetAnalyticBenchmarkResponseDataByPlatformFromJSON(json: any): GetAnalyticBenchmarkResponseDataByPlatform {
	return GetAnalyticBenchmarkResponseDataByPlatformFromJSONTyped(json, false);
}
export function GetAnalyticBenchmarkResponseDataByPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponseDataByPlatform {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'category': json['category'],
		'metrics': GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSON(json['metrics']),
	};
}
export function GetAnalyticBenchmarkResponseDataByPlatformToJSON(value?: GetAnalyticBenchmarkResponseDataByPlatform | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'category': value.category,
		'metrics': GetAnalyticBenchmarkResponseDataByPlatformMetricsToJSON(value.metrics),
	};
}
