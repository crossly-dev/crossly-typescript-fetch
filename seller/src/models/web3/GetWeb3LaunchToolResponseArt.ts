export interface GetWeb3LaunchToolResponseArt {
	count: number;
	revealed: boolean;
	revealedAt?: string | null;
}
export function GetWeb3LaunchToolResponseArtFromJSON(json: any): GetWeb3LaunchToolResponseArt {
	return GetWeb3LaunchToolResponseArtFromJSONTyped(json, false);
}
export function GetWeb3LaunchToolResponseArtFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchToolResponseArt {
	if (json == null) return json;
	return {
		'count': json['count'],
		'revealed': json['revealed'],
		'revealedAt': json['revealedAt'] ?? undefined,
	};
}
export function GetWeb3LaunchToolResponseArtToJSON(value?: GetWeb3LaunchToolResponseArt | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'revealed': value.revealed,
		'revealedAt': value.revealedAt,
	};
}
