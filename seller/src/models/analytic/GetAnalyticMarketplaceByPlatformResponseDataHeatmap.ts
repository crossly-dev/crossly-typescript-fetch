export interface GetAnalyticMarketplaceByPlatformResponseDataHeatmap {
	hour: number;
	sales: number;
}
export function GetAnalyticMarketplaceByPlatformResponseDataHeatmapFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataHeatmap {
	return GetAnalyticMarketplaceByPlatformResponseDataHeatmapFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceByPlatformResponseDataHeatmapFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataHeatmap {
	if (json == null) return json;
	return {
		'hour': json['hour'],
		'sales': json['sales'],
	};
}
export function GetAnalyticMarketplaceByPlatformResponseDataHeatmapToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataHeatmap | null): any {
	if (value == null) return value;
	return {
		'hour': value.hour,
		'sales': value.sales,
	};
}
