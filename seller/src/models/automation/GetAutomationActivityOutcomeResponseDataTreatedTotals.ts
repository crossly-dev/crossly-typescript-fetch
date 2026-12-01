export interface GetAutomationActivityOutcomeResponseDataTreatedTotals {
	likes: number;
	offers: number;
	sales: number;
}
export function GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON(json: any): GetAutomationActivityOutcomeResponseDataTreatedTotals {
	return GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSONTyped(json, false);
}
export function GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityOutcomeResponseDataTreatedTotals {
	if (json == null) return json;
	return {
		'likes': json['likes'],
		'offers': json['offers'],
		'sales': json['sales'],
	};
}
export function GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON(value?: GetAutomationActivityOutcomeResponseDataTreatedTotals | null): any {
	if (value == null) return value;
	return {
		'likes': value.likes,
		'offers': value.offers,
		'sales': value.sales,
	};
}
