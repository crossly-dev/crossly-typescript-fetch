import { CreateWorldMarketListingResponseData, CreateWorldMarketListingResponseDataFromJSON, CreateWorldMarketListingResponseDataToJSON } from './CreateWorldMarketListingResponseData.ts';
export interface CreateWorldMarketListingResponse {
	data: CreateWorldMarketListingResponseData;
}
export function CreateWorldMarketListingResponseFromJSON(json: any): CreateWorldMarketListingResponse {
	return CreateWorldMarketListingResponseFromJSONTyped(json, false);
}
export function CreateWorldMarketListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketListingResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldMarketListingResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldMarketListingResponseToJSON(value?: CreateWorldMarketListingResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldMarketListingResponseDataToJSON(value.data),
	};
}
