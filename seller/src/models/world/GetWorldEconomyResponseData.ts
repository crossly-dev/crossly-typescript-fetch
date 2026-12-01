import { GetWorldEconomyResponseDataFormula, GetWorldEconomyResponseDataFormulaFromJSON, GetWorldEconomyResponseDataFormulaToJSON } from './GetWorldEconomyResponseDataFormula.ts';
import { GetWorldEconomyResponseDataHistory, GetWorldEconomyResponseDataHistoryFromJSON, GetWorldEconomyResponseDataHistoryToJSON } from './GetWorldEconomyResponseDataHistory.ts';
import { GetWorldEconomyResponseDataScheduled, GetWorldEconomyResponseDataScheduledFromJSON, GetWorldEconomyResponseDataScheduledToJSON } from './GetWorldEconomyResponseDataScheduled.ts';
import { GetWorldEconomyResponseDataTerms, GetWorldEconomyResponseDataTermsFromJSON, GetWorldEconomyResponseDataTermsToJSON } from './GetWorldEconomyResponseDataTerms.ts';
export interface GetWorldEconomyResponseData {
	version: number;
	effectiveAt: string;
	terms: GetWorldEconomyResponseDataTerms;
	scheduled: Array<GetWorldEconomyResponseDataScheduled>;
	history: Array<GetWorldEconomyResponseDataHistory>;
	formula: GetWorldEconomyResponseDataFormula;
	guarantees: Array<string>;
}
export function GetWorldEconomyResponseDataFromJSON(json: any): GetWorldEconomyResponseData {
	return GetWorldEconomyResponseDataFromJSONTyped(json, false);
}
export function GetWorldEconomyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEconomyResponseData {
	if (json == null) return json;
	return {
		'version': json['version'],
		'effectiveAt': json['effectiveAt'],
		'terms': GetWorldEconomyResponseDataTermsFromJSON(json['terms']),
		'scheduled': ((json['scheduled'] as Array<any>).map(GetWorldEconomyResponseDataScheduledFromJSON)),
		'history': ((json['history'] as Array<any>).map(GetWorldEconomyResponseDataHistoryFromJSON)),
		'formula': GetWorldEconomyResponseDataFormulaFromJSON(json['formula']),
		'guarantees': json['guarantees'],
	};
}
export function GetWorldEconomyResponseDataToJSON(value?: GetWorldEconomyResponseData | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'effectiveAt': value.effectiveAt,
		'terms': GetWorldEconomyResponseDataTermsToJSON(value.terms),
		'scheduled': ((value.scheduled as Array<any>).map(GetWorldEconomyResponseDataScheduledToJSON)),
		'history': ((value.history as Array<any>).map(GetWorldEconomyResponseDataHistoryToJSON)),
		'formula': GetWorldEconomyResponseDataFormulaToJSON(value.formula),
		'guarantees': value.guarantees,
	};
}
