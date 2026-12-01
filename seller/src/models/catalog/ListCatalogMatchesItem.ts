import { ListCatalogMatchesItemItem, ListCatalogMatchesItemItemFromJSON, ListCatalogMatchesItemItemToJSON } from './ListCatalogMatchesItemItem.ts';
import { ListCatalogMatchesItemProduct, ListCatalogMatchesItemProductFromJSON, ListCatalogMatchesItemProductToJSON } from './ListCatalogMatchesItemProduct.ts';
export interface ListCatalogMatchesItem {
	id: string;
	inventoryItemId: string;
	status: string;
	source: string;
	score: number;
	/** 0–1, null when either photo was never embedded. */
	imageCosine?: number | null;
	titleScore?: number | null;
	reasons: Array<string>;
	rank: number;
	createdAt: string;
	item: ListCatalogMatchesItemItem;
	product: ListCatalogMatchesItemProduct;
}
export function ListCatalogMatchesItemFromJSON(json: any): ListCatalogMatchesItem {
	return ListCatalogMatchesItemFromJSONTyped(json, false);
}
export function ListCatalogMatchesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCatalogMatchesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'inventoryItemId': json['inventoryItemId'],
		'status': json['status'],
		'source': json['source'],
		'score': json['score'],
		'imageCosine': json['imageCosine'] ?? undefined,
		'titleScore': json['titleScore'] ?? undefined,
		'reasons': json['reasons'],
		'rank': json['rank'],
		'createdAt': json['createdAt'],
		'item': ListCatalogMatchesItemItemFromJSON(json['item']),
		'product': ListCatalogMatchesItemProductFromJSON(json['product']),
	};
}
export function ListCatalogMatchesItemToJSON(value?: ListCatalogMatchesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'inventoryItemId': value.inventoryItemId,
		'status': value.status,
		'source': value.source,
		'score': value.score,
		'imageCosine': value.imageCosine,
		'titleScore': value.titleScore,
		'reasons': value.reasons,
		'rank': value.rank,
		'createdAt': value.createdAt,
		'item': ListCatalogMatchesItemItemToJSON(value.item),
		'product': ListCatalogMatchesItemProductToJSON(value.product),
	};
}
