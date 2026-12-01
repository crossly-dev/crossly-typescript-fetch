import { GetAccountClosureChecklistResponseAutomations, GetAccountClosureChecklistResponseAutomationsFromJSON, GetAccountClosureChecklistResponseAutomationsToJSON } from './GetAccountClosureChecklistResponseAutomations.ts';
import { GetAccountClosureChecklistResponseLiveListings, GetAccountClosureChecklistResponseLiveListingsFromJSON, GetAccountClosureChecklistResponseLiveListingsToJSON } from './GetAccountClosureChecklistResponseLiveListings.ts';
export interface GetAccountClosureChecklistResponse {
	liveListings: GetAccountClosureChecklistResponseLiveListings;
	automations: GetAccountClosureChecklistResponseAutomations;
	subscriptions: number;
	blockers: Array<string>;
}
export function GetAccountClosureChecklistResponseFromJSON(json: any): GetAccountClosureChecklistResponse {
	return GetAccountClosureChecklistResponseFromJSONTyped(json, false);
}
export function GetAccountClosureChecklistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountClosureChecklistResponse {
	if (json == null) return json;
	return {
		'liveListings': GetAccountClosureChecklistResponseLiveListingsFromJSON(json['liveListings']),
		'automations': GetAccountClosureChecklistResponseAutomationsFromJSON(json['automations']),
		'subscriptions': json['subscriptions'],
		'blockers': json['blockers'],
	};
}
export function GetAccountClosureChecklistResponseToJSON(value?: GetAccountClosureChecklistResponse | null): any {
	if (value == null) return value;
	return {
		'liveListings': GetAccountClosureChecklistResponseLiveListingsToJSON(value.liveListings),
		'automations': GetAccountClosureChecklistResponseAutomationsToJSON(value.automations),
		'subscriptions': value.subscriptions,
		'blockers': value.blockers,
	};
}
