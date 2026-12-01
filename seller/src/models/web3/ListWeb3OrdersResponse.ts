import { exists } from '../../runtime.ts';
import { ListWeb3OrdersItem, ListWeb3OrdersItemFromJSON, ListWeb3OrdersItemToJSON } from './ListWeb3OrdersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWeb3OrdersResponse {
	/** The rows. */
	data: Array<ListWeb3OrdersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWeb3OrdersResponseFromJSON(json: any): ListWeb3OrdersResponse {
	return ListWeb3OrdersResponseFromJSONTyped(json, false);
}
export function ListWeb3OrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3OrdersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWeb3OrdersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWeb3OrdersResponseToJSON(value?: ListWeb3OrdersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWeb3OrdersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
