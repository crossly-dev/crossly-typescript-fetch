export interface CreateListingAdCampaignRequest {
	program: CreateListingAdCampaignRequestProgramEnum;
	name: string;
	ratePct?: number;
	dailyBudgetCents?: number;
	startsAt?: string;
	endsAt?: string;
	/** The program's other registry fields by key (weeklyBudgetCents, durationDays …). */
	fields?: { [key: string]: any; };
}
export enum CreateListingAdCampaignRequestProgramEnum {
	Bump = 'bump',
	Boost = 'boost',
	PromotedListingRate = 'promoted_listing_rate',
	CpcCampaign = 'cpc_campaign'
}
export function CreateListingAdCampaignRequestFromJSON(json: any): CreateListingAdCampaignRequest {
	return CreateListingAdCampaignRequestFromJSONTyped(json, false);
}
export function CreateListingAdCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdCampaignRequest {
	if (json == null) return json;
	return {
		'program': json['program'],
		'name': json['name'],
		'ratePct': json['ratePct'] ?? undefined,
		'dailyBudgetCents': json['dailyBudgetCents'] ?? undefined,
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'fields': json['fields'] ?? undefined,
	};
}
export function CreateListingAdCampaignRequestToJSON(value?: CreateListingAdCampaignRequest | null): any {
	if (value == null) return value;
	return {
		'program': value.program,
		'name': value.name,
		'ratePct': value.ratePct,
		'dailyBudgetCents': value.dailyBudgetCents,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'fields': value.fields,
	};
}
