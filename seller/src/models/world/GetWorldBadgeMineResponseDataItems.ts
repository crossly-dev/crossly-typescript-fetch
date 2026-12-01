import { GetWorldBadgeMineResponseDataItemsGame, GetWorldBadgeMineResponseDataItemsGameFromJSON, GetWorldBadgeMineResponseDataItemsGameToJSON } from './GetWorldBadgeMineResponseDataItemsGame.ts';
export interface GetWorldBadgeMineResponseDataItems {
	id: string;
	name: string;
	description: string;
	iconUrl?: string | null;
	earnedAt: string;
	game: GetWorldBadgeMineResponseDataItemsGame;
}
export function GetWorldBadgeMineResponseDataItemsFromJSON(json: any): GetWorldBadgeMineResponseDataItems {
	return GetWorldBadgeMineResponseDataItemsFromJSONTyped(json, false);
}
export function GetWorldBadgeMineResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldBadgeMineResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'description': json['description'],
		'iconUrl': json['iconUrl'] ?? undefined,
		'earnedAt': json['earnedAt'],
		'game': GetWorldBadgeMineResponseDataItemsGameFromJSON(json['game']),
	};
}
export function GetWorldBadgeMineResponseDataItemsToJSON(value?: GetWorldBadgeMineResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'description': value.description,
		'iconUrl': value.iconUrl,
		'earnedAt': value.earnedAt,
		'game': GetWorldBadgeMineResponseDataItemsGameToJSON(value.game),
	};
}
