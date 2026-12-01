import { exists } from '../../runtime.ts';
import { GetWorldHuntResponseDataCleared, GetWorldHuntResponseDataClearedFromJSON, GetWorldHuntResponseDataClearedToJSON } from './GetWorldHuntResponseDataCleared.ts';
import { GetWorldHuntResponseDataKeys, GetWorldHuntResponseDataKeysFromJSON, GetWorldHuntResponseDataKeysToJSON } from './GetWorldHuntResponseDataKeys.ts';
import { GetWorldHuntResponseDataSeason, GetWorldHuntResponseDataSeasonFromJSON, GetWorldHuntResponseDataSeasonToJSON } from './GetWorldHuntResponseDataSeason.ts';
export interface GetWorldHuntResponseData {
	season?: GetWorldHuntResponseDataSeason | null;
	started: boolean;
	held: number;
	keys: Array<GetWorldHuntResponseDataKeys>;
	cleared?: GetWorldHuntResponseDataCleared | null;
}
export function GetWorldHuntResponseDataFromJSON(json: any): GetWorldHuntResponseData {
	return GetWorldHuntResponseDataFromJSONTyped(json, false);
}
export function GetWorldHuntResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntResponseData {
	if (json == null) return json;
	return {
		'season': !exists(json, 'season') ? undefined : GetWorldHuntResponseDataSeasonFromJSON(json['season']),
		'started': json['started'],
		'held': json['held'],
		'keys': ((json['keys'] as Array<any>).map(GetWorldHuntResponseDataKeysFromJSON)),
		'cleared': !exists(json, 'cleared') ? undefined : GetWorldHuntResponseDataClearedFromJSON(json['cleared']),
	};
}
export function GetWorldHuntResponseDataToJSON(value?: GetWorldHuntResponseData | null): any {
	if (value == null) return value;
	return {
		'season': GetWorldHuntResponseDataSeasonToJSON(value.season),
		'started': value.started,
		'held': value.held,
		'keys': ((value.keys as Array<any>).map(GetWorldHuntResponseDataKeysToJSON)),
		'cleared': GetWorldHuntResponseDataClearedToJSON(value.cleared),
	};
}
