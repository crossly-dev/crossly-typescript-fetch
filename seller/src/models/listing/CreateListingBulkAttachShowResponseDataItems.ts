export interface CreateListingBulkAttachShowResponseDataItems {
	listingId: string;
	ok: boolean;
	/** The Crossly copy that went into the lineup (Crossly shows only). */
	platformListingId?: string | null;
	/** not_on_crossly | lineup_full when it was not attached; already_in_lineup when it was there before (ok). */
	code?: CreateListingBulkAttachShowResponseDataItemsCodeEnum;
}
export enum CreateListingBulkAttachShowResponseDataItemsCodeEnum {
	NotOnCrossly = 'not_on_crossly',
	LineupFull = 'lineup_full',
	AlreadyInLineup = 'already_in_lineup'
}
export function CreateListingBulkAttachShowResponseDataItemsFromJSON(json: any): CreateListingBulkAttachShowResponseDataItems {
	return CreateListingBulkAttachShowResponseDataItemsFromJSONTyped(json, false);
}
export function CreateListingBulkAttachShowResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAttachShowResponseDataItems {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'ok': json['ok'],
		'platformListingId': json['platformListingId'] ?? undefined,
		'code': json['code'] ?? undefined,
	};
}
export function CreateListingBulkAttachShowResponseDataItemsToJSON(value?: CreateListingBulkAttachShowResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'ok': value.ok,
		'platformListingId': value.platformListingId,
		'code': value.code,
	};
}
