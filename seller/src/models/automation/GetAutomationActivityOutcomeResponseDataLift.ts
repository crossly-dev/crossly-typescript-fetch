/** treated.per ÷ untreated.per (null when the untreated rate is 0 or there is nothing to compare). */
export interface GetAutomationActivityOutcomeResponseDataLift {
	likes?: number | null;
	offers?: number | null;
	sales?: number | null;
}
export function GetAutomationActivityOutcomeResponseDataLiftFromJSON(json: any): GetAutomationActivityOutcomeResponseDataLift {
	return GetAutomationActivityOutcomeResponseDataLiftFromJSONTyped(json, false);
}
export function GetAutomationActivityOutcomeResponseDataLiftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityOutcomeResponseDataLift {
	if (json == null) return json;
	return {
		'likes': json['likes'] ?? undefined,
		'offers': json['offers'] ?? undefined,
		'sales': json['sales'] ?? undefined,
	};
}
export function GetAutomationActivityOutcomeResponseDataLiftToJSON(value?: GetAutomationActivityOutcomeResponseDataLift | null): any {
	if (value == null) return value;
	return {
		'likes': value.likes,
		'offers': value.offers,
		'sales': value.sales,
	};
}
