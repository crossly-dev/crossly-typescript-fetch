import { GetAnalyticOverviewResponseData, GetAnalyticOverviewResponseDataFromJSON, GetAnalyticOverviewResponseDataToJSON } from './GetAnalyticOverviewResponseData.ts';
export interface GetAnalyticOverviewResponse {
	data: GetAnalyticOverviewResponseData;
}
export function GetAnalyticOverviewResponseFromJSON(json: any): GetAnalyticOverviewResponse {
	return GetAnalyticOverviewResponseFromJSONTyped(json, false);
}
export function GetAnalyticOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOverviewResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticOverviewResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticOverviewResponseToJSON(value?: GetAnalyticOverviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticOverviewResponseDataToJSON(value.data),
	};
}
