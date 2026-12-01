export interface CreateSponsoredAdCampaignRequestListings {
	platformListingId: string;
	bidCents?: number | null;
	status?: CreateSponsoredAdCampaignRequestListingsStatusEnum;
	boostBps?: number | null;
}
export enum CreateSponsoredAdCampaignRequestListingsStatusEnum {
	Active = 'active',
	Paused = 'paused'
}
export function CreateSponsoredAdCampaignRequestListingsFromJSON(json: any): CreateSponsoredAdCampaignRequestListings {
	return CreateSponsoredAdCampaignRequestListingsFromJSONTyped(json, false);
}
export function CreateSponsoredAdCampaignRequestListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdCampaignRequestListings {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'bidCents': json['bidCents'] ?? undefined,
		'status': json['status'] ?? undefined,
		'boostBps': json['boostBps'] ?? undefined,
	};
}
export function CreateSponsoredAdCampaignRequestListingsToJSON(value?: CreateSponsoredAdCampaignRequestListings | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'bidCents': value.bidCents,
		'status': value.status,
		'boostBps': value.boostBps,
	};
}
