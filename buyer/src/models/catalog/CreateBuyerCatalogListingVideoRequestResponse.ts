import { CreateBuyerCatalogListingVideoRequestResponseData, CreateBuyerCatalogListingVideoRequestResponseDataFromJSON, CreateBuyerCatalogListingVideoRequestResponseDataToJSON } from './CreateBuyerCatalogListingVideoRequestResponseData.ts';
export interface CreateBuyerCatalogListingVideoRequestResponse {
	data: CreateBuyerCatalogListingVideoRequestResponseData;
}
export function CreateBuyerCatalogListingVideoRequestResponseFromJSON(json: any): CreateBuyerCatalogListingVideoRequestResponse {
	return CreateBuyerCatalogListingVideoRequestResponseFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingVideoRequestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingVideoRequestResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerCatalogListingVideoRequestResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerCatalogListingVideoRequestResponseToJSON(value?: CreateBuyerCatalogListingVideoRequestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerCatalogListingVideoRequestResponseDataToJSON(value.data),
	};
}
