import { GetWorldContestMineResponseDataEntries, GetWorldContestMineResponseDataEntriesFromJSON, GetWorldContestMineResponseDataEntriesToJSON } from './GetWorldContestMineResponseDataEntries.ts';
import { GetWorldContestMineResponseDataPrizes, GetWorldContestMineResponseDataPrizesFromJSON, GetWorldContestMineResponseDataPrizesToJSON } from './GetWorldContestMineResponseDataPrizes.ts';
export interface GetWorldContestMineResponseData {
	entries: Array<GetWorldContestMineResponseDataEntries>;
	prizes: Array<GetWorldContestMineResponseDataPrizes>;
}
export function GetWorldContestMineResponseDataFromJSON(json: any): GetWorldContestMineResponseData {
	return GetWorldContestMineResponseDataFromJSONTyped(json, false);
}
export function GetWorldContestMineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldContestMineResponseData {
	if (json == null) return json;
	return {
		'entries': ((json['entries'] as Array<any>).map(GetWorldContestMineResponseDataEntriesFromJSON)),
		'prizes': ((json['prizes'] as Array<any>).map(GetWorldContestMineResponseDataPrizesFromJSON)),
	};
}
export function GetWorldContestMineResponseDataToJSON(value?: GetWorldContestMineResponseData | null): any {
	if (value == null) return value;
	return {
		'entries': ((value.entries as Array<any>).map(GetWorldContestMineResponseDataEntriesToJSON)),
		'prizes': ((value.prizes as Array<any>).map(GetWorldContestMineResponseDataPrizesToJSON)),
	};
}
