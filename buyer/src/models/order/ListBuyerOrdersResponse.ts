import { exists } from '../../runtime.ts';
import { ListBuyerOrdersItem, ListBuyerOrdersItemFromJSON, ListBuyerOrdersItemToJSON } from './ListBuyerOrdersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerOrdersResponse {
	/** The rows. */
	data: Array<ListBuyerOrdersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerOrdersResponseFromJSON(json: any): ListBuyerOrdersResponse {
	return ListBuyerOrdersResponseFromJSONTyped(json, false);
}
export function ListBuyerOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerOrdersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerOrdersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerOrdersResponseToJSON(value?: ListBuyerOrdersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerOrdersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
