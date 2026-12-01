export interface SponsoredAdCampaignResponseDataListings {
	platformListingId: string;
	slug?: string | null;
	title: string;
	thumbnail?: string | null;
	priceCents?: number | null;
	live: boolean;
	bidCents?: number | null;
	boostBps?: number | null;
	suggestedBidCents: number;
	status: SponsoredAdCampaignResponseDataListingsStatusEnum;
}
export enum SponsoredAdCampaignResponseDataListingsStatusEnum {
	Active = 'active',
	Paused = 'paused'
}
export function SponsoredAdCampaignResponseDataListingsFromJSON(json: any): SponsoredAdCampaignResponseDataListings {
	return SponsoredAdCampaignResponseDataListingsFromJSONTyped(json, false);
}
export function SponsoredAdCampaignResponseDataListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseDataListings {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'slug': json['slug'] ?? undefined,
		'title': json['title'],
		'thumbnail': json['thumbnail'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'live': json['live'],
		'bidCents': json['bidCents'] ?? undefined,
		'boostBps': json['boostBps'] ?? undefined,
		'suggestedBidCents': json['suggestedBidCents'],
		'status': json['status'],
	};
}
export function SponsoredAdCampaignResponseDataListingsToJSON(value?: SponsoredAdCampaignResponseDataListings | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'slug': value.slug,
		'title': value.title,
		'thumbnail': value.thumbnail,
		'priceCents': value.priceCents,
		'live': value.live,
		'bidCents': value.bidCents,
		'boostBps': value.boostBps,
		'suggestedBidCents': value.suggestedBidCents,
		'status': value.status,
	};
}
