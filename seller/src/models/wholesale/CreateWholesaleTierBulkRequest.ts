import { CreateWholesaleTierBulkRequestBreaks, CreateWholesaleTierBulkRequestBreaksFromJSON, CreateWholesaleTierBulkRequestBreaksToJSON } from './CreateWholesaleTierBulkRequestBreaks.ts';
export interface CreateWholesaleTierBulkRequest {
	platformListingIds: Array<string>;
	/** Percent off the listing's price at each break, in basis points. */
	breaks: Array<CreateWholesaleTierBulkRequestBreaks>;
}
export function CreateWholesaleTierBulkRequestFromJSON(json: any): CreateWholesaleTierBulkRequest {
	return CreateWholesaleTierBulkRequestFromJSONTyped(json, false);
}
export function CreateWholesaleTierBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleTierBulkRequest {
	if (json == null) return json;
	return {
		'platformListingIds': json['platformListingIds'],
		'breaks': ((json['breaks'] as Array<any>).map(CreateWholesaleTierBulkRequestBreaksFromJSON)),
	};
}
export function CreateWholesaleTierBulkRequestToJSON(value?: CreateWholesaleTierBulkRequest | null): any {
	if (value == null) return value;
	return {
		'platformListingIds': value.platformListingIds,
		'breaks': ((value.breaks as Array<any>).map(CreateWholesaleTierBulkRequestBreaksToJSON)),
	};
}
