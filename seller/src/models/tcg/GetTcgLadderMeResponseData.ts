import { exists } from '../../runtime.ts';
import { GetTcgLadderMeResponseDataQueued, GetTcgLadderMeResponseDataQueuedFromJSON, GetTcgLadderMeResponseDataQueuedToJSON } from './GetTcgLadderMeResponseDataQueued.ts';
export interface GetTcgLadderMeResponseData {
	place?: number | null;
	queued?: GetTcgLadderMeResponseDataQueued | null;
	season: string;
	rating: number;
	peak: number;
	tier: string;
	tierName: string;
	games: number;
	wins: number;
	losses: number;
	draws: number;
}
export function GetTcgLadderMeResponseDataFromJSON(json: any): GetTcgLadderMeResponseData {
	return GetTcgLadderMeResponseDataFromJSONTyped(json, false);
}
export function GetTcgLadderMeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgLadderMeResponseData {
	if (json == null) return json;
	return {
		'place': json['place'] ?? undefined,
		'queued': !exists(json, 'queued') ? undefined : GetTcgLadderMeResponseDataQueuedFromJSON(json['queued']),
		'season': json['season'],
		'rating': json['rating'],
		'peak': json['peak'],
		'tier': json['tier'],
		'tierName': json['tierName'],
		'games': json['games'],
		'wins': json['wins'],
		'losses': json['losses'],
		'draws': json['draws'],
	};
}
export function GetTcgLadderMeResponseDataToJSON(value?: GetTcgLadderMeResponseData | null): any {
	if (value == null) return value;
	return {
		'place': value.place,
		'queued': GetTcgLadderMeResponseDataQueuedToJSON(value.queued),
		'season': value.season,
		'rating': value.rating,
		'peak': value.peak,
		'tier': value.tier,
		'tierName': value.tierName,
		'games': value.games,
		'wins': value.wins,
		'losses': value.losses,
		'draws': value.draws,
	};
}
