export interface GetAnalyticDashboardResponseCancelRate {
	current: number;
	previous: number;
}
export function GetAnalyticDashboardResponseCancelRateFromJSON(json: any): GetAnalyticDashboardResponseCancelRate {
	return GetAnalyticDashboardResponseCancelRateFromJSONTyped(json, false);
}
export function GetAnalyticDashboardResponseCancelRateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseCancelRate {
	if (json == null) return json;
	return {
		'current': json['current'],
		'previous': json['previous'],
	};
}
export function GetAnalyticDashboardResponseCancelRateToJSON(value?: GetAnalyticDashboardResponseCancelRate | null): any {
	if (value == null) return value;
	return {
		'current': value.current,
		'previous': value.previous,
	};
}
