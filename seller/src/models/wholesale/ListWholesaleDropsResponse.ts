import { exists } from '../../runtime.ts';
import { ListWholesaleDropsItem, ListWholesaleDropsItemFromJSON, ListWholesaleDropsItemToJSON } from './ListWholesaleDropsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWholesaleDropsResponse {
	/** The rows. */
	data: Array<ListWholesaleDropsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWholesaleDropsResponseFromJSON(json: any): ListWholesaleDropsResponse {
	return ListWholesaleDropsResponseFromJSONTyped(json, false);
}
export function ListWholesaleDropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleDropsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWholesaleDropsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWholesaleDropsResponseToJSON(value?: ListWholesaleDropsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWholesaleDropsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
