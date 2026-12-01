import { CreateBuyerCatalogListingRentalQuoteResponseData, CreateBuyerCatalogListingRentalQuoteResponseDataFromJSON, CreateBuyerCatalogListingRentalQuoteResponseDataToJSON } from './CreateBuyerCatalogListingRentalQuoteResponseData.ts';
export interface CreateBuyerCatalogListingRentalQuoteResponse {
	data: CreateBuyerCatalogListingRentalQuoteResponseData;
}
export function CreateBuyerCatalogListingRentalQuoteResponseFromJSON(json: any): CreateBuyerCatalogListingRentalQuoteResponse {
	return CreateBuyerCatalogListingRentalQuoteResponseFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingRentalQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalQuoteResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerCatalogListingRentalQuoteResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerCatalogListingRentalQuoteResponseToJSON(value?: CreateBuyerCatalogListingRentalQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerCatalogListingRentalQuoteResponseDataToJSON(value.data),
	};
}
