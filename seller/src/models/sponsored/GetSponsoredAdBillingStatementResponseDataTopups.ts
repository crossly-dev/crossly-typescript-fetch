export interface GetSponsoredAdBillingStatementResponseDataTopups {
	at: string;
	amountCents: number;
	receiptNumber?: string | null;
	trigger: string;
}
export function GetSponsoredAdBillingStatementResponseDataTopupsFromJSON(json: any): GetSponsoredAdBillingStatementResponseDataTopups {
	return GetSponsoredAdBillingStatementResponseDataTopupsFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingStatementResponseDataTopupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingStatementResponseDataTopups {
	if (json == null) return json;
	return {
		'at': json['at'],
		'amountCents': json['amountCents'],
		'receiptNumber': json['receiptNumber'] ?? undefined,
		'trigger': json['trigger'],
	};
}
export function GetSponsoredAdBillingStatementResponseDataTopupsToJSON(value?: GetSponsoredAdBillingStatementResponseDataTopups | null): any {
	if (value == null) return value;
	return {
		'at': value.at,
		'amountCents': value.amountCents,
		'receiptNumber': value.receiptNumber,
		'trigger': value.trigger,
	};
}
