export interface ListCreatorCardGamesItemSpecWin {
	kind: string;
	target?: number;
}
export function ListCreatorCardGamesItemSpecWinFromJSON(json: any): ListCreatorCardGamesItemSpecWin {
	return ListCreatorCardGamesItemSpecWinFromJSONTyped(json, false);
}
export function ListCreatorCardGamesItemSpecWinFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesItemSpecWin {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'target': json['target'] ?? undefined,
	};
}
export function ListCreatorCardGamesItemSpecWinToJSON(value?: ListCreatorCardGamesItemSpecWin | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'target': value.target,
	};
}
