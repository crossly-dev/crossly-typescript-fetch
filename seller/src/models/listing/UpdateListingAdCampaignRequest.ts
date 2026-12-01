export interface UpdateListingAdCampaignRequest {
	name?: string;
	dailyBudgetCents?: number;
	endsAt?: string | null;
	status?: UpdateListingAdCampaignRequestStatusEnum;
}
export enum UpdateListingAdCampaignRequestStatusEnum {
	Paused = 'paused',
	Running = 'running',
	Ended = 'ended'
}
export function UpdateListingAdCampaignRequestFromJSON(json: any): UpdateListingAdCampaignRequest {
	return UpdateListingAdCampaignRequestFromJSONTyped(json, false);
}
export function UpdateListingAdCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingAdCampaignRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'dailyBudgetCents': json['dailyBudgetCents'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'status': json['status'] ?? undefined,
	};
}
export function UpdateListingAdCampaignRequestToJSON(value?: UpdateListingAdCampaignRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'dailyBudgetCents': value.dailyBudgetCents,
		'endsAt': value.endsAt,
		'status': value.status,
	};
}
