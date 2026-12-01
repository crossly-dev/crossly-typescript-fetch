import { GetSpatialStreetPlotQuoteResponseData, GetSpatialStreetPlotQuoteResponseDataFromJSON, GetSpatialStreetPlotQuoteResponseDataToJSON } from './GetSpatialStreetPlotQuoteResponseData.ts';
export interface GetSpatialStreetPlotQuoteResponse {
	data: GetSpatialStreetPlotQuoteResponseData;
}
export function GetSpatialStreetPlotQuoteResponseFromJSON(json: any): GetSpatialStreetPlotQuoteResponse {
	return GetSpatialStreetPlotQuoteResponseFromJSONTyped(json, false);
}
export function GetSpatialStreetPlotQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetPlotQuoteResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialStreetPlotQuoteResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialStreetPlotQuoteResponseToJSON(value?: GetSpatialStreetPlotQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialStreetPlotQuoteResponseDataToJSON(value.data),
	};
}
