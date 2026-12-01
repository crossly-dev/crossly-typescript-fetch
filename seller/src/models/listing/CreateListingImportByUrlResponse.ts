import { exists } from '../../runtime.ts';
import { CreateListingImportByUrlResponseListing, CreateListingImportByUrlResponseListingFromJSON, CreateListingImportByUrlResponseListingToJSON } from './CreateListingImportByUrlResponseListing.ts';
export interface CreateListingImportByUrlResponse {
	outcome: string;
	listing?: CreateListingImportByUrlResponseListing | null;
}
export function CreateListingImportByUrlResponseFromJSON(json: any): CreateListingImportByUrlResponse {
	return CreateListingImportByUrlResponseFromJSONTyped(json, false);
}
export function CreateListingImportByUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingImportByUrlResponse {
	if (json == null) return json;
	return {
		'outcome': json['outcome'],
		'listing': !exists(json, 'listing') ? undefined : CreateListingImportByUrlResponseListingFromJSON(json['listing']),
	};
}
export function CreateListingImportByUrlResponseToJSON(value?: CreateListingImportByUrlResponse | null): any {
	if (value == null) return value;
	return {
		'outcome': value.outcome,
		'listing': CreateListingImportByUrlResponseListingToJSON(value.listing),
	};
}
