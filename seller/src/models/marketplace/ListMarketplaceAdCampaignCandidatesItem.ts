export interface ListMarketplaceAdCampaignCandidatesItem {
	platformListingId: string;
	listingId: string;
	title?: string | null;
	thumbnail?: string | null;
	priceCents?: number | null;
	/** In ANOTHER campaign of the same program (joining this one moves it). */
	otherCampaignId?: string | null;
}
export function ListMarketplaceAdCampaignCandidatesItemFromJSON(json: any): ListMarketplaceAdCampaignCandidatesItem {
	return ListMarketplaceAdCampaignCandidatesItemFromJSONTyped(json, false);
}
export function ListMarketplaceAdCampaignCandidatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdCampaignCandidatesItem {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
		'thumbnail': json['thumbnail'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'otherCampaignId': json['otherCampaignId'] ?? undefined,
	};
}
export function ListMarketplaceAdCampaignCandidatesItemToJSON(value?: ListMarketplaceAdCampaignCandidatesItem | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'listingId': value.listingId,
		'title': value.title,
		'thumbnail': value.thumbnail,
		'priceCents': value.priceCents,
		'otherCampaignId': value.otherCampaignId,
	};
}
