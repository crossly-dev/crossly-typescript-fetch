import { exists } from '../../runtime.ts';
import { ListSalesItem, ListSalesItemFromJSON, ListSalesItemToJSON } from './ListSalesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSalesResponse {
	/** The rows. */
	data: Array<ListSalesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSalesResponseFromJSON(json: any): ListSalesResponse {
	return ListSalesResponseFromJSONTyped(json, false);
}
export function ListSalesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSalesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSalesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSalesResponseToJSON(value?: ListSalesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSalesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
