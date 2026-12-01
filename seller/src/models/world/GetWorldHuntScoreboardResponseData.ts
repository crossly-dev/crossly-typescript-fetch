import { exists } from '../../runtime.ts';
import { GetWorldHuntResponseDataSeason, GetWorldHuntResponseDataSeasonFromJSON, GetWorldHuntResponseDataSeasonToJSON } from './GetWorldHuntResponseDataSeason.ts';
import { GetWorldHuntScoreboardResponseDataFinishers, GetWorldHuntScoreboardResponseDataFinishersFromJSON, GetWorldHuntScoreboardResponseDataFinishersToJSON } from './GetWorldHuntScoreboardResponseDataFinishers.ts';
export interface GetWorldHuntScoreboardResponseData {
	season?: GetWorldHuntResponseDataSeason | null;
	/** The first GREAT_HUNT_SCOREBOARD_ROWS through the Gate, in order. */
	finishers: Array<GetWorldHuntScoreboardResponseDataFinishers>;
	/** Everybody through the Gate this season. */
	total: number;
}
export function GetWorldHuntScoreboardResponseDataFromJSON(json: any): GetWorldHuntScoreboardResponseData {
	return GetWorldHuntScoreboardResponseDataFromJSONTyped(json, false);
}
export function GetWorldHuntScoreboardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntScoreboardResponseData {
	if (json == null) return json;
	return {
		'season': !exists(json, 'season') ? undefined : GetWorldHuntResponseDataSeasonFromJSON(json['season']),
		'finishers': ((json['finishers'] as Array<any>).map(GetWorldHuntScoreboardResponseDataFinishersFromJSON)),
		'total': json['total'],
	};
}
export function GetWorldHuntScoreboardResponseDataToJSON(value?: GetWorldHuntScoreboardResponseData | null): any {
	if (value == null) return value;
	return {
		'season': GetWorldHuntResponseDataSeasonToJSON(value.season),
		'finishers': ((value.finishers as Array<any>).map(GetWorldHuntScoreboardResponseDataFinishersToJSON)),
		'total': value.total,
	};
}
