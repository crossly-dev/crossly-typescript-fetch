export interface CreateWeb3FavoriteResponse {
	favorited: boolean;
}
export function CreateWeb3FavoriteResponseFromJSON(json: any): CreateWeb3FavoriteResponse {
	return CreateWeb3FavoriteResponseFromJSONTyped(json, false);
}
export function CreateWeb3FavoriteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3FavoriteResponse {
	if (json == null) return json;
	return {
		'favorited': json['favorited'],
	};
}
export function CreateWeb3FavoriteResponseToJSON(value?: CreateWeb3FavoriteResponse | null): any {
	if (value == null) return value;
	return {
		'favorited': value.favorited,
	};
}
