import { CreateSpatialPropertyListingBuyResponseData, CreateSpatialPropertyListingBuyResponseDataFromJSON, CreateSpatialPropertyListingBuyResponseDataToJSON } from './CreateSpatialPropertyListingBuyResponseData.ts';
export interface CreateSpatialPropertyListingBuyResponse {
	data: CreateSpatialPropertyListingBuyResponseData;
}
export function CreateSpatialPropertyListingBuyResponseFromJSON(json: any): CreateSpatialPropertyListingBuyResponse {
	return CreateSpatialPropertyListingBuyResponseFromJSONTyped(json, false);
}
export function CreateSpatialPropertyListingBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyListingBuyResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialPropertyListingBuyResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialPropertyListingBuyResponseToJSON(value?: CreateSpatialPropertyListingBuyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialPropertyListingBuyResponseDataToJSON(value.data),
	};
}
