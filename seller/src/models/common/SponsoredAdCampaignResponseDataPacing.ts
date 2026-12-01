export interface SponsoredAdCampaignResponseDataPacing {
	spentTodayCents: number;
	dailyCapped: boolean;
	reason?: string | null;
}
export function SponsoredAdCampaignResponseDataPacingFromJSON(json: any): SponsoredAdCampaignResponseDataPacing {
	return SponsoredAdCampaignResponseDataPacingFromJSONTyped(json, false);
}
export function SponsoredAdCampaignResponseDataPacingFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseDataPacing {
	if (json == null) return json;
	return {
		'spentTodayCents': json['spentTodayCents'],
		'dailyCapped': json['dailyCapped'],
		'reason': json['reason'] ?? undefined,
	};
}
export function SponsoredAdCampaignResponseDataPacingToJSON(value?: SponsoredAdCampaignResponseDataPacing | null): any {
	if (value == null) return value;
	return {
		'spentTodayCents': value.spentTodayCents,
		'dailyCapped': value.dailyCapped,
		'reason': value.reason,
	};
}
