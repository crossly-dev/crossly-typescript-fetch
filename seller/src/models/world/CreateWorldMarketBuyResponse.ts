import { CreateWorldMarketBuyResponseData, CreateWorldMarketBuyResponseDataFromJSON, CreateWorldMarketBuyResponseDataToJSON } from './CreateWorldMarketBuyResponseData.ts';
export interface CreateWorldMarketBuyResponse {
	data: CreateWorldMarketBuyResponseData;
}
export function CreateWorldMarketBuyResponseFromJSON(json: any): CreateWorldMarketBuyResponse {
	return CreateWorldMarketBuyResponseFromJSONTyped(json, false);
}
export function CreateWorldMarketBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketBuyResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldMarketBuyResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldMarketBuyResponseToJSON(value?: CreateWorldMarketBuyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldMarketBuyResponseDataToJSON(value.data),
	};
}
