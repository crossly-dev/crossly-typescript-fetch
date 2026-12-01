export interface UpdateWorldFavoriteRequest {
	key: string;
	favorite: boolean;
}
export function UpdateWorldFavoriteRequestFromJSON(json: any): UpdateWorldFavoriteRequest {
	return UpdateWorldFavoriteRequestFromJSONTyped(json, false);
}
export function UpdateWorldFavoriteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldFavoriteRequest {
	if (json == null) return json;
	return {
		'key': json['key'],
		'favorite': json['favorite'],
	};
}
export function UpdateWorldFavoriteRequestToJSON(value?: UpdateWorldFavoriteRequest | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'favorite': value.favorite,
	};
}
