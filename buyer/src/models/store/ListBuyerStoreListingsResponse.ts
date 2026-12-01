import { exists } from '../../runtime.ts';
import { ListBuyerStoreListingsItem, ListBuyerStoreListingsItemFromJSON, ListBuyerStoreListingsItemToJSON } from './ListBuyerStoreListingsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerStoreListingsResponse {
	/** The rows. */
	data: Array<ListBuyerStoreListingsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerStoreListingsResponseFromJSON(json: any): ListBuyerStoreListingsResponse {
	return ListBuyerStoreListingsResponseFromJSONTyped(json, false);
}
export function ListBuyerStoreListingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerStoreListingsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerStoreListingsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerStoreListingsResponseToJSON(value?: ListBuyerStoreListingsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerStoreListingsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
