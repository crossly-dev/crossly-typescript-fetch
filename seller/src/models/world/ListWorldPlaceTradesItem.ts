export interface ListWorldPlaceTradesItem {
	itemId: string;
	postPath: string;
	title: string;
}
export function ListWorldPlaceTradesItemFromJSON(json: any): ListWorldPlaceTradesItem {
	return ListWorldPlaceTradesItemFromJSONTyped(json, false);
}
export function ListWorldPlaceTradesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradesItem {
	if (json == null) return json;
	return {
		'itemId': json['itemId'],
		'postPath': json['postPath'],
		'title': json['title'],
	};
}
export function ListWorldPlaceTradesItemToJSON(value?: ListWorldPlaceTradesItem | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'postPath': value.postPath,
		'title': value.title,
	};
}
