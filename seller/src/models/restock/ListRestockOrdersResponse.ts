import { exists } from '../../runtime.ts';
import { ListRestockOrdersItem, ListRestockOrdersItemFromJSON, ListRestockOrdersItemToJSON } from './ListRestockOrdersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListRestockOrdersResponse {
	/** The rows. */
	data: Array<ListRestockOrdersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListRestockOrdersResponseFromJSON(json: any): ListRestockOrdersResponse {
	return ListRestockOrdersResponseFromJSONTyped(json, false);
}
export function ListRestockOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRestockOrdersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListRestockOrdersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListRestockOrdersResponseToJSON(value?: ListRestockOrdersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListRestockOrdersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
