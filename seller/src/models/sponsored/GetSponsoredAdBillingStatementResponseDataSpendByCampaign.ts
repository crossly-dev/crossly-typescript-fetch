export interface GetSponsoredAdBillingStatementResponseDataSpendByCampaign {
	campaign: string;
	clicks: number;
	spendCents: number;
}
export function GetSponsoredAdBillingStatementResponseDataSpendByCampaignFromJSON(json: any): GetSponsoredAdBillingStatementResponseDataSpendByCampaign {
	return GetSponsoredAdBillingStatementResponseDataSpendByCampaignFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingStatementResponseDataSpendByCampaignFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingStatementResponseDataSpendByCampaign {
	if (json == null) return json;
	return {
		'campaign': json['campaign'],
		'clicks': json['clicks'],
		'spendCents': json['spendCents'],
	};
}
export function GetSponsoredAdBillingStatementResponseDataSpendByCampaignToJSON(value?: GetSponsoredAdBillingStatementResponseDataSpendByCampaign | null): any {
	if (value == null) return value;
	return {
		'campaign': value.campaign,
		'clicks': value.clicks,
		'spendCents': value.spendCents,
	};
}
