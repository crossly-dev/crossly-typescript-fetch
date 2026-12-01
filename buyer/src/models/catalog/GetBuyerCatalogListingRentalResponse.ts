import { exists } from '../../runtime.ts';
import { GetBuyerCatalogListingRentalResponseData, GetBuyerCatalogListingRentalResponseDataFromJSON, GetBuyerCatalogListingRentalResponseDataToJSON } from './GetBuyerCatalogListingRentalResponseData.ts';
export interface GetBuyerCatalogListingRentalResponse {
	data?: GetBuyerCatalogListingRentalResponseData | null;
}
export function GetBuyerCatalogListingRentalResponseFromJSON(json: any): GetBuyerCatalogListingRentalResponse {
	return GetBuyerCatalogListingRentalResponseFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerCatalogListingRentalResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerCatalogListingRentalResponseToJSON(value?: GetBuyerCatalogListingRentalResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerCatalogListingRentalResponseDataToJSON(value.data),
	};
}
