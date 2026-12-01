export interface GetAnalyticDashboardResponseSalesByPlatform {
	platform: string;
	count: number;
	revenue: number;
}
export function GetAnalyticDashboardResponseSalesByPlatformFromJSON(json: any): GetAnalyticDashboardResponseSalesByPlatform {
	return GetAnalyticDashboardResponseSalesByPlatformFromJSONTyped(json, false);
}
export function GetAnalyticDashboardResponseSalesByPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseSalesByPlatform {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'count': json['count'],
		'revenue': json['revenue'],
	};
}
export function GetAnalyticDashboardResponseSalesByPlatformToJSON(value?: GetAnalyticDashboardResponseSalesByPlatform | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'count': value.count,
		'revenue': value.revenue,
	};
}
