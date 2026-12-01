export interface ListBuyerBoardsItem {
	id: string;
	title: string;
	isPublic: boolean;
	shareToken: string;
	coverUrl?: string | null;
	itemCount: number;
	updatedAt: string;
}
export function ListBuyerBoardsItemFromJSON(json: any): ListBuyerBoardsItem {
	return ListBuyerBoardsItemFromJSONTyped(json, false);
}
export function ListBuyerBoardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerBoardsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'isPublic': json['isPublic'],
		'shareToken': json['shareToken'],
		'coverUrl': json['coverUrl'] ?? undefined,
		'itemCount': json['itemCount'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListBuyerBoardsItemToJSON(value?: ListBuyerBoardsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'isPublic': value.isPublic,
		'shareToken': value.shareToken,
		'coverUrl': value.coverUrl,
		'itemCount': value.itemCount,
		'updatedAt': value.updatedAt,
	};
}
