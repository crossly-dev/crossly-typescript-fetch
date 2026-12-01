export interface GetSponsoredAdBillingResponseDataInvoices {
	day: string;
	spendCents: number;
	clicks: number;
}
export function GetSponsoredAdBillingResponseDataInvoicesFromJSON(json: any): GetSponsoredAdBillingResponseDataInvoices {
	return GetSponsoredAdBillingResponseDataInvoicesFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataInvoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataInvoices {
	if (json == null) return json;
	return {
		'day': json['day'],
		'spendCents': json['spendCents'],
		'clicks': json['clicks'],
	};
}
export function GetSponsoredAdBillingResponseDataInvoicesToJSON(value?: GetSponsoredAdBillingResponseDataInvoices | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'spendCents': value.spendCents,
		'clicks': value.clicks,
	};
}
