import { exists } from '../../runtime.ts';
import { ListWholesaleFreightRequestsItem, ListWholesaleFreightRequestsItemFromJSON, ListWholesaleFreightRequestsItemToJSON } from './ListWholesaleFreightRequestsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWholesaleFreightRequestsResponse {
	/** The rows. */
	data: Array<ListWholesaleFreightRequestsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWholesaleFreightRequestsResponseFromJSON(json: any): ListWholesaleFreightRequestsResponse {
	return ListWholesaleFreightRequestsResponseFromJSONTyped(json, false);
}
export function ListWholesaleFreightRequestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleFreightRequestsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWholesaleFreightRequestsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWholesaleFreightRequestsResponseToJSON(value?: ListWholesaleFreightRequestsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWholesaleFreightRequestsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
