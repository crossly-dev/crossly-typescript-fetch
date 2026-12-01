export interface CreateListingBulkAutomationResponseDataRows {
	listingId: string;
	title?: string | null;
	/** At least one marketplace copy will be acted on. */
	eligible: boolean;
	/** The marketplaces it runs on. */
	platforms: Array<string>;
	/** Why a copy (or the whole listing) is left out. */
	skipped: Array<{ [key: string]: any; }>;
	/** offer_likers: the discount sent, in percent off the price now. */
	percentOff?: number | null;
	/** offer_likers: the offer price; price_drop: the new price (cents, on the listing's own price). */
	priceCents?: number | null;
}
export function CreateListingBulkAutomationResponseDataRowsFromJSON(json: any): CreateListingBulkAutomationResponseDataRows {
	return CreateListingBulkAutomationResponseDataRowsFromJSONTyped(json, false);
}
export function CreateListingBulkAutomationResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAutomationResponseDataRows {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
		'eligible': json['eligible'],
		'platforms': json['platforms'],
		'skipped': json['skipped'],
		'percentOff': json['percentOff'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
	};
}
export function CreateListingBulkAutomationResponseDataRowsToJSON(value?: CreateListingBulkAutomationResponseDataRows | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'title': value.title,
		'eligible': value.eligible,
		'platforms': value.platforms,
		'skipped': value.skipped,
		'percentOff': value.percentOff,
		'priceCents': value.priceCents,
	};
}
