import { GetWorldPropertyPlotResponseData, GetWorldPropertyPlotResponseDataFromJSON, GetWorldPropertyPlotResponseDataToJSON } from './GetWorldPropertyPlotResponseData.ts';
export interface GetWorldPropertyPlotResponse {
	data: GetWorldPropertyPlotResponseData;
}
export function GetWorldPropertyPlotResponseFromJSON(json: any): GetWorldPropertyPlotResponse {
	return GetWorldPropertyPlotResponseFromJSONTyped(json, false);
}
export function GetWorldPropertyPlotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyPlotResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPropertyPlotResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPropertyPlotResponseToJSON(value?: GetWorldPropertyPlotResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPropertyPlotResponseDataToJSON(value.data),
	};
}
