import { GetAnalyticByPlatformResponseBreakdown, GetAnalyticByPlatformResponseBreakdownFromJSON, GetAnalyticByPlatformResponseBreakdownToJSON } from './GetAnalyticByPlatformResponseBreakdown.ts';
export interface GetAnalyticByPlatformResponse {
	days: number;
	breakdown: Array<GetAnalyticByPlatformResponseBreakdown>;
}
export function GetAnalyticByPlatformResponseFromJSON(json: any): GetAnalyticByPlatformResponse {
	return GetAnalyticByPlatformResponseFromJSONTyped(json, false);
}
export function GetAnalyticByPlatformResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticByPlatformResponse {
	if (json == null) return json;
	return {
		'days': json['days'],
		'breakdown': ((json['breakdown'] as Array<any>).map(GetAnalyticByPlatformResponseBreakdownFromJSON)),
	};
}
export function GetAnalyticByPlatformResponseToJSON(value?: GetAnalyticByPlatformResponse | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'breakdown': ((value.breakdown as Array<any>).map(GetAnalyticByPlatformResponseBreakdownToJSON)),
	};
}
