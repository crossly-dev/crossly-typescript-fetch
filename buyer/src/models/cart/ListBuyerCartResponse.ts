import { exists } from '../../runtime.ts';
import { ListBuyerCartItem, ListBuyerCartItemFromJSON, ListBuyerCartItemToJSON } from './ListBuyerCartItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerCartResponse {
	/** The rows. */
	data: Array<ListBuyerCartItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerCartResponseFromJSON(json: any): ListBuyerCartResponse {
	return ListBuyerCartResponseFromJSONTyped(json, false);
}
export function ListBuyerCartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCartResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerCartItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerCartResponseToJSON(value?: ListBuyerCartResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerCartItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
