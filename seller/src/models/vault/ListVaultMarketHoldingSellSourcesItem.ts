export interface ListVaultMarketHoldingSellSourcesItem {
	vaultItemId: string;
	name?: string | null;
	imageUrl?: string | null;
	variantLabel?: string | null;
	condition: string;
	gradeKey?: string | null;
	status: string;
	situation: string;
	valueCents?: number | null;
	valueSource: string;
	inventoryItemId?: string | null;
	/** The Crossly listing a show or a drop sells (the item's oldest live one), or null. */
	platformListingId?: string | null;
	/** Its master listing (a drop picks master listing ids). */
	listingId?: string | null;
	listingTitle?: string | null;
	priceCents?: number | null;
	/** Why it cannot go on the block yet, null when it can. */
	blocked?: ListVaultMarketHoldingSellSourcesItemBlockedEnum;
	blockedReason?: string | null;
}
export enum ListVaultMarketHoldingSellSourcesItemBlockedEnum {
	NotSentIn = 'not_sent_in',
	NotOnShelf = 'not_on_shelf',
	NoCrosslyListing = 'no_crossly_listing'
}
export function ListVaultMarketHoldingSellSourcesItemFromJSON(json: any): ListVaultMarketHoldingSellSourcesItem {
	return ListVaultMarketHoldingSellSourcesItemFromJSONTyped(json, false);
}
export function ListVaultMarketHoldingSellSourcesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHoldingSellSourcesItem {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'variantLabel': json['variantLabel'] ?? undefined,
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'status': json['status'],
		'situation': json['situation'],
		'valueCents': json['valueCents'] ?? undefined,
		'valueSource': json['valueSource'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'listingTitle': json['listingTitle'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'blocked': json['blocked'] ?? undefined,
		'blockedReason': json['blockedReason'] ?? undefined,
	};
}
export function ListVaultMarketHoldingSellSourcesItemToJSON(value?: ListVaultMarketHoldingSellSourcesItem | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'variantLabel': value.variantLabel,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'status': value.status,
		'situation': value.situation,
		'valueCents': value.valueCents,
		'valueSource': value.valueSource,
		'inventoryItemId': value.inventoryItemId,
		'platformListingId': value.platformListingId,
		'listingId': value.listingId,
		'listingTitle': value.listingTitle,
		'priceCents': value.priceCents,
		'blocked': value.blocked,
		'blockedReason': value.blockedReason,
	};
}
