import { CreateBuyerCatalogListingRentalResponseData, CreateBuyerCatalogListingRentalResponseDataFromJSON, CreateBuyerCatalogListingRentalResponseDataToJSON } from './CreateBuyerCatalogListingRentalResponseData.ts';
export interface CreateBuyerCatalogListingRentalResponse {
	data: CreateBuyerCatalogListingRentalResponseData;
}
export function CreateBuyerCatalogListingRentalResponseFromJSON(json: any): CreateBuyerCatalogListingRentalResponse {
	return CreateBuyerCatalogListingRentalResponseFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerCatalogListingRentalResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerCatalogListingRentalResponseToJSON(value?: CreateBuyerCatalogListingRentalResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerCatalogListingRentalResponseDataToJSON(value.data),
	};
}
