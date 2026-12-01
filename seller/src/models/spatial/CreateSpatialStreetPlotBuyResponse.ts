import { CreateSpatialStreetPlotBuyResponseData, CreateSpatialStreetPlotBuyResponseDataFromJSON, CreateSpatialStreetPlotBuyResponseDataToJSON } from './CreateSpatialStreetPlotBuyResponseData.ts';
export interface CreateSpatialStreetPlotBuyResponse {
	data: CreateSpatialStreetPlotBuyResponseData;
}
export function CreateSpatialStreetPlotBuyResponseFromJSON(json: any): CreateSpatialStreetPlotBuyResponse {
	return CreateSpatialStreetPlotBuyResponseFromJSONTyped(json, false);
}
export function CreateSpatialStreetPlotBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetPlotBuyResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialStreetPlotBuyResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialStreetPlotBuyResponseToJSON(value?: CreateSpatialStreetPlotBuyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialStreetPlotBuyResponseDataToJSON(value.data),
	};
}
