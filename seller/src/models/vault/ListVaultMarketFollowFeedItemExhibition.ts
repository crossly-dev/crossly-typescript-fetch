export interface ListVaultMarketFollowFeedItemExhibition {
	key: string;
	title: string;
}
export function ListVaultMarketFollowFeedItemExhibitionFromJSON(json: any): ListVaultMarketFollowFeedItemExhibition {
	return ListVaultMarketFollowFeedItemExhibitionFromJSONTyped(json, false);
}
export function ListVaultMarketFollowFeedItemExhibitionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFeedItemExhibition {
	if (json == null) return json;
	return {
		'key': json['key'],
		'title': json['title'],
	};
}
export function ListVaultMarketFollowFeedItemExhibitionToJSON(value?: ListVaultMarketFollowFeedItemExhibition | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'title': value.title,
	};
}
