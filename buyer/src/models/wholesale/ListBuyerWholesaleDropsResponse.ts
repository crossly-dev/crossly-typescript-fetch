import { exists } from '../../runtime.ts';
import { ListBuyerWholesaleDropsItem, ListBuyerWholesaleDropsItemFromJSON, ListBuyerWholesaleDropsItemToJSON } from './ListBuyerWholesaleDropsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerWholesaleDropsResponse {
	/** The rows. */
	data: Array<ListBuyerWholesaleDropsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerWholesaleDropsResponseFromJSON(json: any): ListBuyerWholesaleDropsResponse {
	return ListBuyerWholesaleDropsResponseFromJSONTyped(json, false);
}
export function ListBuyerWholesaleDropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWholesaleDropsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerWholesaleDropsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerWholesaleDropsResponseToJSON(value?: ListBuyerWholesaleDropsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerWholesaleDropsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
