import { exists } from '../../runtime.ts';
import { ListBuyerWishlistsItem, ListBuyerWishlistsItemFromJSON, ListBuyerWishlistsItemToJSON } from './ListBuyerWishlistsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerWishlistsResponse {
	/** The rows. */
	data: Array<ListBuyerWishlistsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerWishlistsResponseFromJSON(json: any): ListBuyerWishlistsResponse {
	return ListBuyerWishlistsResponseFromJSONTyped(json, false);
}
export function ListBuyerWishlistsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWishlistsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerWishlistsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerWishlistsResponseToJSON(value?: ListBuyerWishlistsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerWishlistsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
