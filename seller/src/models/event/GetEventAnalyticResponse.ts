import { GetEventAnalyticResponseData, GetEventAnalyticResponseDataFromJSON, GetEventAnalyticResponseDataToJSON } from './GetEventAnalyticResponseData.ts';
export interface GetEventAnalyticResponse {
	data: GetEventAnalyticResponseData;
}
export function GetEventAnalyticResponseFromJSON(json: any): GetEventAnalyticResponse {
	return GetEventAnalyticResponseFromJSONTyped(json, false);
}
export function GetEventAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventAnalyticResponse {
	if (json == null) return json;
	return {
		'data': GetEventAnalyticResponseDataFromJSON(json['data']),
	};
}
export function GetEventAnalyticResponseToJSON(value?: GetEventAnalyticResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetEventAnalyticResponseDataToJSON(value.data),
	};
}
