export interface CreateListingAdCampaignListingRequest {
	/** Crossly platform_listings ids (uuids) on this marketplace. */
	platformListingIds: Array<string>;
	ratePct?: number;
}
export function CreateListingAdCampaignListingRequestFromJSON(json: any): CreateListingAdCampaignListingRequest {
	return CreateListingAdCampaignListingRequestFromJSONTyped(json, false);
}
export function CreateListingAdCampaignListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdCampaignListingRequest {
	if (json == null) return json;
	return {
		'platformListingIds': json['platformListingIds'],
		'ratePct': json['ratePct'] ?? undefined,
	};
}
export function CreateListingAdCampaignListingRequestToJSON(value?: CreateListingAdCampaignListingRequest | null): any {
	if (value == null) return value;
	return {
		'platformListingIds': value.platformListingIds,
		'ratePct': value.ratePct,
	};
}
