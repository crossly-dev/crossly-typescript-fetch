export interface GetBookResponseDataEstimatedTaxQuarters {
	due: string;
	profitCents: number;
	suggestedPaymentCents: number;
}
export function GetBookResponseDataEstimatedTaxQuartersFromJSON(json: any): GetBookResponseDataEstimatedTaxQuarters {
	return GetBookResponseDataEstimatedTaxQuartersFromJSONTyped(json, false);
}
export function GetBookResponseDataEstimatedTaxQuartersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataEstimatedTaxQuarters {
	if (json == null) return json;
	return {
		'due': json['due'],
		'profitCents': json['profitCents'],
		'suggestedPaymentCents': json['suggestedPaymentCents'],
	};
}
export function GetBookResponseDataEstimatedTaxQuartersToJSON(value?: GetBookResponseDataEstimatedTaxQuarters | null): any {
	if (value == null) return value;
	return {
		'due': value.due,
		'profitCents': value.profitCents,
		'suggestedPaymentCents': value.suggestedPaymentCents,
	};
}
