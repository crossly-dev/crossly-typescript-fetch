import { ListListingIssuesItemFix, ListListingIssuesItemFixFromJSON, ListListingIssuesItemFixToJSON } from './ListListingIssuesItemFix.ts';
export interface ListListingIssuesItem {
	key: string;
	type: ListListingIssuesItemTypeEnum;
	severity: ListListingIssuesItemSeverityEnum;
	listingId: string;
	listingTitle?: string | null;
	listingImage?: string | null;
	/** The marketplace the issue is about (null: the listing itself, e.g. missing_sku). */
	platform?: string | null;
	accountSlot?: number | null;
	/** platform_listings.id (null for listing-level issues and publish_failed). */
	platformListingDbId?: string | null;
	platformListingUrl?: string | null;
	/** What is wrong, in the seller's words. Never a raw error. */
	reason: string;
	fix: ListListingIssuesItemFix;
	/** qty_mismatch: what the marketplace shows and what it should. */
	listedQuantity?: number | null;
	expectedQuantity?: number | null;
	/** price_drift: what the marketplace shows and what the rules expect (the suggested price), in `currency`. */
	listedPrice?: number | null;
	suggestedPrice?: number | null;
	currency?: string | null;
	/** When the condition started or was last seen, when known (ISO). */
	since?: string | null;
}
export enum ListListingIssuesItemTypeEnum {
	SoldButLive = 'sold_but_live',
	PartiallyDelisted = 'partially_delisted',
	QtyMismatch = 'qty_mismatch',
	PriceDrift = 'price_drift',
	MissingSku = 'missing_sku',
	PublishFailed = 'publish_failed',
	StaleSync = 'stale_sync',
	UnlinkedLive = 'unlinked_live'
}/**
*/
export enum ListListingIssuesItemSeverityEnum {
	Info = 'info',
	Warning = 'warning',
	Danger = 'danger'
}
export function ListListingIssuesItemFromJSON(json: any): ListListingIssuesItem {
	return ListListingIssuesItemFromJSONTyped(json, false);
}
export function ListListingIssuesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingIssuesItem {
	if (json == null) return json;
	return {
		'key': json['key'],
		'type': json['type'],
		'severity': json['severity'],
		'listingId': json['listingId'],
		'listingTitle': json['listingTitle'] ?? undefined,
		'listingImage': json['listingImage'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'accountSlot': json['accountSlot'] ?? undefined,
		'platformListingDbId': json['platformListingDbId'] ?? undefined,
		'platformListingUrl': json['platformListingUrl'] ?? undefined,
		'reason': json['reason'],
		'fix': ListListingIssuesItemFixFromJSON(json['fix']),
		'listedQuantity': json['listedQuantity'] ?? undefined,
		'expectedQuantity': json['expectedQuantity'] ?? undefined,
		'listedPrice': json['listedPrice'] ?? undefined,
		'suggestedPrice': json['suggestedPrice'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'since': json['since'] ?? undefined,
	};
}
export function ListListingIssuesItemToJSON(value?: ListListingIssuesItem | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'type': value.type,
		'severity': value.severity,
		'listingId': value.listingId,
		'listingTitle': value.listingTitle,
		'listingImage': value.listingImage,
		'platform': value.platform,
		'accountSlot': value.accountSlot,
		'platformListingDbId': value.platformListingDbId,
		'platformListingUrl': value.platformListingUrl,
		'reason': value.reason,
		'fix': ListListingIssuesItemFixToJSON(value.fix),
		'listedQuantity': value.listedQuantity,
		'expectedQuantity': value.expectedQuantity,
		'listedPrice': value.listedPrice,
		'suggestedPrice': value.suggestedPrice,
		'currency': value.currency,
		'since': value.since,
	};
}
