import { GetNftMarketListingResponseListings, GetNftMarketListingResponseListingsFromJSON, GetNftMarketListingResponseListingsToJSON } from './GetNftMarketListingResponseListings.ts';
export interface GetNftMarketListingResponse {
	listings: Array<GetNftMarketListingResponseListings>;
}
export function GetNftMarketListingResponseFromJSON(json: any): GetNftMarketListingResponse {
	return GetNftMarketListingResponseFromJSONTyped(json, false);
}
export function GetNftMarketListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetNftMarketListingResponse {
	if (json == null) return json;
	return {
		'listings': ((json['listings'] as Array<any>).map(GetNftMarketListingResponseListingsFromJSON)),
	};
}
export function GetNftMarketListingResponseToJSON(value?: GetNftMarketListingResponse | null): any {
	if (value == null) return value;
	return {
		'listings': ((value.listings as Array<any>).map(GetNftMarketListingResponseListingsToJSON)),
	};
}
