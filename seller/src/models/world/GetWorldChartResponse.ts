import { GetWorldChartResponseData, GetWorldChartResponseDataFromJSON, GetWorldChartResponseDataToJSON } from './GetWorldChartResponseData.ts';
export interface GetWorldChartResponse {
	data: GetWorldChartResponseData;
}
export function GetWorldChartResponseFromJSON(json: any): GetWorldChartResponse {
	return GetWorldChartResponseFromJSONTyped(json, false);
}
export function GetWorldChartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldChartResponse {
	if (json == null) return json;
	return {
		'data': GetWorldChartResponseDataFromJSON(json['data']),
	};
}
export function GetWorldChartResponseToJSON(value?: GetWorldChartResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldChartResponseDataToJSON(value.data),
	};
}
