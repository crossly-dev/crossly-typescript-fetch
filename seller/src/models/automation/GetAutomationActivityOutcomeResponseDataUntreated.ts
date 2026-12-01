import { GetAutomationActivityOutcomeResponseDataTreatedTotals, GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON, GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON } from './GetAutomationActivityOutcomeResponseDataTreatedTotals.ts';
export interface GetAutomationActivityOutcomeResponseDataUntreated {
	/** Treated: shares / relists counted. Untreated: listings counted. */
	n: number;
	totals: GetAutomationActivityOutcomeResponseDataTreatedTotals;
	per: GetAutomationActivityOutcomeResponseDataTreatedTotals;
}
export function GetAutomationActivityOutcomeResponseDataUntreatedFromJSON(json: any): GetAutomationActivityOutcomeResponseDataUntreated {
	return GetAutomationActivityOutcomeResponseDataUntreatedFromJSONTyped(json, false);
}
export function GetAutomationActivityOutcomeResponseDataUntreatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityOutcomeResponseDataUntreated {
	if (json == null) return json;
	return {
		'n': json['n'],
		'totals': GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON(json['totals']),
		'per': GetAutomationActivityOutcomeResponseDataTreatedTotalsFromJSON(json['per']),
	};
}
export function GetAutomationActivityOutcomeResponseDataUntreatedToJSON(value?: GetAutomationActivityOutcomeResponseDataUntreated | null): any {
	if (value == null) return value;
	return {
		'n': value.n,
		'totals': GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON(value.totals),
		'per': GetAutomationActivityOutcomeResponseDataTreatedTotalsToJSON(value.per),
	};
}
