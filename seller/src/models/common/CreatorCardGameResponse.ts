import { ListCreatorCardGamesItem, ListCreatorCardGamesItemFromJSON, ListCreatorCardGamesItemToJSON } from '../creator/ListCreatorCardGamesItem.ts';
export interface CreatorCardGameResponse {
	data: ListCreatorCardGamesItem;
}
export function CreatorCardGameResponseFromJSON(json: any): CreatorCardGameResponse {
	return CreatorCardGameResponseFromJSONTyped(json, false);
}
export function CreatorCardGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardGameResponse {
	if (json == null) return json;
	return {
		'data': ListCreatorCardGamesItemFromJSON(json['data']),
	};
}
export function CreatorCardGameResponseToJSON(value?: CreatorCardGameResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListCreatorCardGamesItemToJSON(value.data),
	};
}
