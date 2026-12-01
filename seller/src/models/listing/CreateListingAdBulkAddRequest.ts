export interface CreateListingAdBulkAddRequest {
	platform: string;
	/** Crossly: the campaign uuid; a marketplace: its own campaign id. */
	campaignId: string;
	/** Master listing ids: each one's live row on `platform` is added. */
	listingIds: Array<string>;
	ratePct?: number;
	bidCents?: number;
}
export function CreateListingAdBulkAddRequestFromJSON(json: any): CreateListingAdBulkAddRequest {
	return CreateListingAdBulkAddRequestFromJSONTyped(json, false);
}
export function CreateListingAdBulkAddRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdBulkAddRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'campaignId': json['campaignId'],
		'listingIds': json['listingIds'],
		'ratePct': json['ratePct'] ?? undefined,
		'bidCents': json['bidCents'] ?? undefined,
	};
}
export function CreateListingAdBulkAddRequestToJSON(value?: CreateListingAdBulkAddRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'campaignId': value.campaignId,
		'listingIds': value.listingIds,
		'ratePct': value.ratePct,
		'bidCents': value.bidCents,
	};
}
