export interface GetSponsoredAdBillingResponseDataFundsCbx {
	live: boolean;
	spendableCents: number;
}
export function GetSponsoredAdBillingResponseDataFundsCbxFromJSON(json: any): GetSponsoredAdBillingResponseDataFundsCbx {
	return GetSponsoredAdBillingResponseDataFundsCbxFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataFundsCbxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFundsCbx {
	if (json == null) return json;
	return {
		'live': json['live'],
		'spendableCents': json['spendableCents'],
	};
}
export function GetSponsoredAdBillingResponseDataFundsCbxToJSON(value?: GetSponsoredAdBillingResponseDataFundsCbx | null): any {
	if (value == null) return value;
	return {
		'live': value.live,
		'spendableCents': value.spendableCents,
	};
}
