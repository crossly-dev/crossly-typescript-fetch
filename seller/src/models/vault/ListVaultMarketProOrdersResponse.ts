import { exists } from '../../runtime.ts';
import { ListVaultMarketProOrdersItem, ListVaultMarketProOrdersItemFromJSON, ListVaultMarketProOrdersItemToJSON } from './ListVaultMarketProOrdersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketProOrdersResponse {
	/** The rows. */
	data: Array<ListVaultMarketProOrdersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketProOrdersResponseFromJSON(json: any): ListVaultMarketProOrdersResponse {
	return ListVaultMarketProOrdersResponseFromJSONTyped(json, false);
}
export function ListVaultMarketProOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProOrdersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketProOrdersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketProOrdersResponseToJSON(value?: ListVaultMarketProOrdersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketProOrdersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
