import { BuyerBoardResponseDataItems, BuyerBoardResponseDataItemsFromJSON, BuyerBoardResponseDataItemsToJSON } from './BuyerBoardResponseDataItems.ts';
export interface BuyerBoardResponseData {
	id: string;
	title: string;
	description?: string | null;
	isPublic: boolean;
	shareToken?: string | null;
	coverUrl?: string | null;
	ownerName: string;
	mine: boolean;
	items: Array<BuyerBoardResponseDataItems>;
	updatedAt: string;
}
export function BuyerBoardResponseDataFromJSON(json: any): BuyerBoardResponseData {
	return BuyerBoardResponseDataFromJSONTyped(json, false);
}
export function BuyerBoardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerBoardResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'isPublic': json['isPublic'],
		'shareToken': json['shareToken'] ?? undefined,
		'coverUrl': json['coverUrl'] ?? undefined,
		'ownerName': json['ownerName'],
		'mine': json['mine'],
		'items': ((json['items'] as Array<any>).map(BuyerBoardResponseDataItemsFromJSON)),
		'updatedAt': json['updatedAt'],
	};
}
export function BuyerBoardResponseDataToJSON(value?: BuyerBoardResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'description': value.description,
		'isPublic': value.isPublic,
		'shareToken': value.shareToken,
		'coverUrl': value.coverUrl,
		'ownerName': value.ownerName,
		'mine': value.mine,
		'items': ((value.items as Array<any>).map(BuyerBoardResponseDataItemsToJSON)),
		'updatedAt': value.updatedAt,
	};
}
