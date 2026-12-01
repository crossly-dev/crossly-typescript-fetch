export interface ListCreatorCardGamesItemCoverCards {
	cardId: string;
	name: string;
	artUrl?: string | null;
}
export function ListCreatorCardGamesItemCoverCardsFromJSON(json: any): ListCreatorCardGamesItemCoverCards {
	return ListCreatorCardGamesItemCoverCardsFromJSONTyped(json, false);
}
export function ListCreatorCardGamesItemCoverCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesItemCoverCards {
	if (json == null) return json;
	return {
		'cardId': json['cardId'],
		'name': json['name'],
		'artUrl': json['artUrl'] ?? undefined,
	};
}
export function ListCreatorCardGamesItemCoverCardsToJSON(value?: ListCreatorCardGamesItemCoverCards | null): any {
	if (value == null) return value;
	return {
		'cardId': value.cardId,
		'name': value.name,
		'artUrl': value.artUrl,
	};
}
