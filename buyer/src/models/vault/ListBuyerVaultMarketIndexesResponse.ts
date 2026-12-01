import { exists } from '../../runtime.ts';
import { ListBuyerVaultMarketIndexesItem, ListBuyerVaultMarketIndexesItemFromJSON, ListBuyerVaultMarketIndexesItemToJSON } from './ListBuyerVaultMarketIndexesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerVaultMarketIndexesResponse {
	/** The rows. */
	data: Array<ListBuyerVaultMarketIndexesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerVaultMarketIndexesResponseFromJSON(json: any): ListBuyerVaultMarketIndexesResponse {
	return ListBuyerVaultMarketIndexesResponseFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketIndexesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketIndexesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketIndexesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerVaultMarketIndexesResponseToJSON(value?: ListBuyerVaultMarketIndexesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerVaultMarketIndexesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
