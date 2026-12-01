import { CreateWorldMarketPlotRentResponseData, CreateWorldMarketPlotRentResponseDataFromJSON, CreateWorldMarketPlotRentResponseDataToJSON } from './CreateWorldMarketPlotRentResponseData.ts';
export interface CreateWorldMarketPlotRentResponse {
	data: CreateWorldMarketPlotRentResponseData;
}
export function CreateWorldMarketPlotRentResponseFromJSON(json: any): CreateWorldMarketPlotRentResponse {
	return CreateWorldMarketPlotRentResponseFromJSONTyped(json, false);
}
export function CreateWorldMarketPlotRentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketPlotRentResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldMarketPlotRentResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldMarketPlotRentResponseToJSON(value?: CreateWorldMarketPlotRentResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldMarketPlotRentResponseDataToJSON(value.data),
	};
}
