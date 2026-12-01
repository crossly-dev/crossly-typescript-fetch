import { exists } from '../../runtime.ts';
import { GetWorldGameLeaderboardResponseDataScoring, GetWorldGameLeaderboardResponseDataScoringFromJSON, GetWorldGameLeaderboardResponseDataScoringToJSON } from './GetWorldGameLeaderboardResponseDataScoring.ts';
import { GetWorldGameResponseDataContests, GetWorldGameResponseDataContestsFromJSON, GetWorldGameResponseDataContestsToJSON } from './GetWorldGameResponseDataContests.ts';
import { GetWorldGameResponseDataPiece, GetWorldGameResponseDataPieceFromJSON, GetWorldGameResponseDataPieceToJSON } from './GetWorldGameResponseDataPiece.ts';
import { GetWorldGameResponseDataRewards, GetWorldGameResponseDataRewardsFromJSON, GetWorldGameResponseDataRewardsToJSON } from './GetWorldGameResponseDataRewards.ts';
import { ListWorldGamesItemPlacesItem, ListWorldGamesItemPlacesItemFromJSON, ListWorldGamesItemPlacesItemToJSON } from './ListWorldGamesItemPlacesItem.ts';
import { MinMax, MinMaxFromJSON, MinMaxToJSON } from '../common/MinMax.ts';
export interface ListWorldGamesItem {
	id: string;
	slug: string;
	name: string;
	version: string;
	description: string;
	mode: ListWorldGamesItemModeEnum;
	players: MinMax;
	places: Array<ListWorldGamesItemPlacesItem>;
	rating: ListWorldGamesItemRatingEnum;
	scoring?: GetWorldGameLeaderboardResponseDataScoring | null;
	contests?: GetWorldGameResponseDataContests | null;
	rewards: Array<GetWorldGameResponseDataRewards>;
	thumbnail?: string | null;
	fits?: { [key: string]: any; } | null;
	piece: GetWorldGameResponseDataPiece;
	author?: string | null;
}
export enum ListWorldGamesItemModeEnum {
	Object = 'object',
	Table = 'table',
	Arena = 'arena'
}/**
*/
export enum ListWorldGamesItemRatingEnum {
	Everyone = 'everyone',
	Teen = 'teen'
}
export function ListWorldGamesItemFromJSON(json: any): ListWorldGamesItem {
	return ListWorldGamesItemFromJSONTyped(json, false);
}
export function ListWorldGamesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGamesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'name': json['name'],
		'version': json['version'],
		'description': json['description'],
		'mode': json['mode'],
		'players': MinMaxFromJSON(json['players']),
		'places': ((json['places'] as Array<any>).map(ListWorldGamesItemPlacesItemFromJSON)),
		'rating': json['rating'],
		'scoring': !exists(json, 'scoring') ? undefined : GetWorldGameLeaderboardResponseDataScoringFromJSON(json['scoring']),
		'contests': !exists(json, 'contests') ? undefined : GetWorldGameResponseDataContestsFromJSON(json['contests']),
		'rewards': ((json['rewards'] as Array<any>).map(GetWorldGameResponseDataRewardsFromJSON)),
		'thumbnail': json['thumbnail'] ?? undefined,
		'fits': json['fits'] ?? undefined,
		'piece': GetWorldGameResponseDataPieceFromJSON(json['piece']),
		'author': json['author'] ?? undefined,
	};
}
export function ListWorldGamesItemToJSON(value?: ListWorldGamesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'name': value.name,
		'version': value.version,
		'description': value.description,
		'mode': value.mode,
		'players': MinMaxToJSON(value.players),
		'places': ((value.places as Array<any>).map(ListWorldGamesItemPlacesItemToJSON)),
		'rating': value.rating,
		'scoring': GetWorldGameLeaderboardResponseDataScoringToJSON(value.scoring),
		'contests': GetWorldGameResponseDataContestsToJSON(value.contests),
		'rewards': ((value.rewards as Array<any>).map(GetWorldGameResponseDataRewardsToJSON)),
		'thumbnail': value.thumbnail,
		'fits': value.fits,
		'piece': GetWorldGameResponseDataPieceToJSON(value.piece),
		'author': value.author,
	};
}
