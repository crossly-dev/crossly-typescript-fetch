export interface CreateListingAdCampaignListingItem {
	platformListingId: string;
	ok: boolean;
	status: string;
	error?: string | null;
}
export function CreateListingAdCampaignListingItemFromJSON(json: any): CreateListingAdCampaignListingItem {
	return CreateListingAdCampaignListingItemFromJSONTyped(json, false);
}
export function CreateListingAdCampaignListingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdCampaignListingItem {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'ok': json['ok'],
		'status': json['status'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateListingAdCampaignListingItemToJSON(value?: CreateListingAdCampaignListingItem | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'ok': value.ok,
		'status': value.status,
		'error': value.error,
	};
}
