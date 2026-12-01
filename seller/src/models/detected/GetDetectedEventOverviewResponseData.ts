import { GetDetectedEventOverviewResponseDataHeadlines, GetDetectedEventOverviewResponseDataHeadlinesFromJSON, GetDetectedEventOverviewResponseDataHeadlinesToJSON } from './GetDetectedEventOverviewResponseDataHeadlines.ts';
import { GetDetectedEventOverviewResponseDataSituations, GetDetectedEventOverviewResponseDataSituationsFromJSON, GetDetectedEventOverviewResponseDataSituationsToJSON } from './GetDetectedEventOverviewResponseDataSituations.ts';
export interface GetDetectedEventOverviewResponseData {
	situations: Array<GetDetectedEventOverviewResponseDataSituations>;
	headlines: GetDetectedEventOverviewResponseDataHeadlines;
	startingPoint: GetDetectedEventOverviewResponseDataStartingPointEnum;
	/** The store's own (non-default) rules. */
	ownRules: number;
	/** Events waiting on the seller (asked, not answered). */
	needsYou: number;
	/** Defaults Crossly re-tuned in the last default upgrade (30 days; the Overview's "We tuned N defaults" line). */
	tuned: number;
}
export enum GetDetectedEventOverviewResponseDataStartingPointEnum {
	Custom = 'custom',
	HandsOn = 'hands_on',
	Balanced = 'balanced',
	HandsOff = 'hands_off'
}
export function GetDetectedEventOverviewResponseDataFromJSON(json: any): GetDetectedEventOverviewResponseData {
	return GetDetectedEventOverviewResponseDataFromJSONTyped(json, false);
}
export function GetDetectedEventOverviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventOverviewResponseData {
	if (json == null) return json;
	return {
		'situations': ((json['situations'] as Array<any>).map(GetDetectedEventOverviewResponseDataSituationsFromJSON)),
		'headlines': GetDetectedEventOverviewResponseDataHeadlinesFromJSON(json['headlines']),
		'startingPoint': json['startingPoint'],
		'ownRules': json['ownRules'],
		'needsYou': json['needsYou'],
		'tuned': json['tuned'],
	};
}
export function GetDetectedEventOverviewResponseDataToJSON(value?: GetDetectedEventOverviewResponseData | null): any {
	if (value == null) return value;
	return {
		'situations': ((value.situations as Array<any>).map(GetDetectedEventOverviewResponseDataSituationsToJSON)),
		'headlines': GetDetectedEventOverviewResponseDataHeadlinesToJSON(value.headlines),
		'startingPoint': value.startingPoint,
		'ownRules': value.ownRules,
		'needsYou': value.needsYou,
		'tuned': value.tuned,
	};
}
