import { CreateNftMarketListingResponseListing, CreateNftMarketListingResponseListingFromJSON, CreateNftMarketListingResponseListingToJSON } from './CreateNftMarketListingResponseListing.ts';
export interface CreateNftMarketListingResponse {
	listing: CreateNftMarketListingResponseListing;
}
export function CreateNftMarketListingResponseFromJSON(json: any): CreateNftMarketListingResponse {
	return CreateNftMarketListingResponseFromJSONTyped(json, false);
}
export function CreateNftMarketListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNftMarketListingResponse {
	if (json == null) return json;
	return {
		'listing': CreateNftMarketListingResponseListingFromJSON(json['listing']),
	};
}
export function CreateNftMarketListingResponseToJSON(value?: CreateNftMarketListingResponse | null): any {
	if (value == null) return value;
	return {
		'listing': CreateNftMarketListingResponseListingToJSON(value.listing),
	};
}
