import { exists } from '../../runtime.ts';
import { ListWholesaleRequestsItem, ListWholesaleRequestsItemFromJSON, ListWholesaleRequestsItemToJSON } from './ListWholesaleRequestsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWholesaleRequestsResponse {
	/** The rows. */
	data: Array<ListWholesaleRequestsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWholesaleRequestsResponseFromJSON(json: any): ListWholesaleRequestsResponse {
	return ListWholesaleRequestsResponseFromJSONTyped(json, false);
}
export function ListWholesaleRequestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleRequestsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWholesaleRequestsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWholesaleRequestsResponseToJSON(value?: ListWholesaleRequestsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWholesaleRequestsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
