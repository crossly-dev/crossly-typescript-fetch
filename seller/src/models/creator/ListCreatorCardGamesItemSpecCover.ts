export interface ListCreatorCardGamesItemSpecCover {
	kind: string;
	cardId?: string;
	accent?: string;
}
export function ListCreatorCardGamesItemSpecCoverFromJSON(json: any): ListCreatorCardGamesItemSpecCover {
	return ListCreatorCardGamesItemSpecCoverFromJSONTyped(json, false);
}
export function ListCreatorCardGamesItemSpecCoverFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesItemSpecCover {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'cardId': json['cardId'] ?? undefined,
		'accent': json['accent'] ?? undefined,
	};
}
export function ListCreatorCardGamesItemSpecCoverToJSON(value?: ListCreatorCardGamesItemSpecCover | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'cardId': value.cardId,
		'accent': value.accent,
	};
}
