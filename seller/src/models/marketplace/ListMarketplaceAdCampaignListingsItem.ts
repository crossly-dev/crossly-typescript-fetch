export interface ListMarketplaceAdCampaignListingsItem {
	/** Crossly platform_listings.id. */
	platformListingId: string;
	listingId: string;
	title?: string | null;
	thumbnail?: string | null;
	priceCents?: number | null;
	status: ListMarketplaceAdCampaignListingsItemStatusEnum;
	ratePct?: number | null;
	error?: string | null;
	/** The auto-enrol rule that added it; null = by hand. */
	enrolledByRuleId?: string | null;
	lastSyncedAt?: string | null;
}
export enum ListMarketplaceAdCampaignListingsItemStatusEnum {
	Live = 'live',
	Paused = 'paused',
	Pending = 'pending',
	Failed = 'failed',
	Ended = 'ended',
	Rejected = 'rejected',
	Removed = 'removed'
}
export function ListMarketplaceAdCampaignListingsItemFromJSON(json: any): ListMarketplaceAdCampaignListingsItem {
	return ListMarketplaceAdCampaignListingsItemFromJSONTyped(json, false);
}
export function ListMarketplaceAdCampaignListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdCampaignListingsItem {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
		'thumbnail': json['thumbnail'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'status': json['status'],
		'ratePct': json['ratePct'] ?? undefined,
		'error': json['error'] ?? undefined,
		'enrolledByRuleId': json['enrolledByRuleId'] ?? undefined,
		'lastSyncedAt': json['lastSyncedAt'] ?? undefined,
	};
}
export function ListMarketplaceAdCampaignListingsItemToJSON(value?: ListMarketplaceAdCampaignListingsItem | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'listingId': value.listingId,
		'title': value.title,
		'thumbnail': value.thumbnail,
		'priceCents': value.priceCents,
		'status': value.status,
		'ratePct': value.ratePct,
		'error': value.error,
		'enrolledByRuleId': value.enrolledByRuleId,
		'lastSyncedAt': value.lastSyncedAt,
	};
}
