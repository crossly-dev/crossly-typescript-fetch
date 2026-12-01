import { GetWeb3CollectionItemResponseIndexed, GetWeb3CollectionItemResponseIndexedFromJSON, GetWeb3CollectionItemResponseIndexedToJSON } from './GetWeb3CollectionItemResponseIndexed.ts';
import { GetWeb3CollectionItemResponseItems, GetWeb3CollectionItemResponseItemsFromJSON, GetWeb3CollectionItemResponseItemsToJSON } from './GetWeb3CollectionItemResponseItems.ts';
export interface GetWeb3CollectionItemResponse {
	items: Array<GetWeb3CollectionItemResponseItems>;
	/** Matching tokens in the whole collection; null when served from a provider page. */
	total?: number | null;
	nextOffset?: number | null;
	indexed: GetWeb3CollectionItemResponseIndexed;
	/** Provider paging, only while the collection is not indexed yet. */
	pageKey?: string | null;
}
export function GetWeb3CollectionItemResponseFromJSON(json: any): GetWeb3CollectionItemResponse {
	return GetWeb3CollectionItemResponseFromJSONTyped(json, false);
}
export function GetWeb3CollectionItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionItemResponse {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(GetWeb3CollectionItemResponseItemsFromJSON)),
		'total': json['total'] ?? undefined,
		'nextOffset': json['nextOffset'] ?? undefined,
		'indexed': GetWeb3CollectionItemResponseIndexedFromJSON(json['indexed']),
		'pageKey': json['pageKey'] ?? undefined,
	};
}
export function GetWeb3CollectionItemResponseToJSON(value?: GetWeb3CollectionItemResponse | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(GetWeb3CollectionItemResponseItemsToJSON)),
		'total': value.total,
		'nextOffset': value.nextOffset,
		'indexed': GetWeb3CollectionItemResponseIndexedToJSON(value.indexed),
		'pageKey': value.pageKey,
	};
}
