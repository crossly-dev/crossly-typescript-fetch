export interface CreateMarketplaceAdCampaignEnrolRequest {
	add?: Array<string>;
	remove?: Array<string>;
	ratePct?: number;
	/** Skip a listing whose price minus the ad fee falls below its break-even offer floor (default on). */
	marginGuard?: boolean;
	/** With the guard: lower the rate per listing to what its margin allows instead of skipping it. */
	lowerRateToMargin?: boolean;
	dryRun?: boolean;
}
export function CreateMarketplaceAdCampaignEnrolRequestFromJSON(json: any): CreateMarketplaceAdCampaignEnrolRequest {
	return CreateMarketplaceAdCampaignEnrolRequestFromJSONTyped(json, false);
}
export function CreateMarketplaceAdCampaignEnrolRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdCampaignEnrolRequest {
	if (json == null) return json;
	return {
		'add': json['add'] ?? undefined,
		'remove': json['remove'] ?? undefined,
		'ratePct': json['ratePct'] ?? undefined,
		'marginGuard': json['marginGuard'] ?? undefined,
		'lowerRateToMargin': json['lowerRateToMargin'] ?? undefined,
		'dryRun': json['dryRun'] ?? undefined,
	};
}
export function CreateMarketplaceAdCampaignEnrolRequestToJSON(value?: CreateMarketplaceAdCampaignEnrolRequest | null): any {
	if (value == null) return value;
	return {
		'add': value.add,
		'remove': value.remove,
		'ratePct': value.ratePct,
		'marginGuard': value.marginGuard,
		'lowerRateToMargin': value.lowerRateToMargin,
		'dryRun': value.dryRun,
	};
}
