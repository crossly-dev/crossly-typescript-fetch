import { exists } from '../../runtime.ts';
import { ListVaultMarketIndexesItem, ListVaultMarketIndexesItemFromJSON, ListVaultMarketIndexesItemToJSON } from './ListVaultMarketIndexesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketIndexesResponse {
	/** The rows. */
	data: Array<ListVaultMarketIndexesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketIndexesResponseFromJSON(json: any): ListVaultMarketIndexesResponse {
	return ListVaultMarketIndexesResponseFromJSONTyped(json, false);
}
export function ListVaultMarketIndexesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketIndexesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketIndexesResponseToJSON(value?: ListVaultMarketIndexesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketIndexesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
