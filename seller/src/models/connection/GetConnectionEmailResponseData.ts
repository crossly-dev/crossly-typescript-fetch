import { GetConnectionEmailResponseDataStats, GetConnectionEmailResponseDataStatsFromJSON, GetConnectionEmailResponseDataStatsToJSON } from './GetConnectionEmailResponseDataStats.ts';
import { ListConnectionEmailItem, ListConnectionEmailItemFromJSON, ListConnectionEmailItemToJSON } from './ListConnectionEmailItem.ts';
export interface GetConnectionEmailResponseData {
	mailbox: ListConnectionEmailItem;
	stats: GetConnectionEmailResponseDataStats;
}
export function GetConnectionEmailResponseDataFromJSON(json: any): GetConnectionEmailResponseData {
	return GetConnectionEmailResponseDataFromJSONTyped(json, false);
}
export function GetConnectionEmailResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionEmailResponseData {
	if (json == null) return json;
	return {
		'mailbox': ListConnectionEmailItemFromJSON(json['mailbox']),
		'stats': GetConnectionEmailResponseDataStatsFromJSON(json['stats']),
	};
}
export function GetConnectionEmailResponseDataToJSON(value?: GetConnectionEmailResponseData | null): any {
	if (value == null) return value;
	return {
		'mailbox': ListConnectionEmailItemToJSON(value.mailbox),
		'stats': GetConnectionEmailResponseDataStatsToJSON(value.stats),
	};
}
