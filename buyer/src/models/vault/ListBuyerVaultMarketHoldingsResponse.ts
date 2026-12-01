import { exists } from '../../runtime.ts';
import { ListBuyerVaultMarketHoldingsItem, ListBuyerVaultMarketHoldingsItemFromJSON, ListBuyerVaultMarketHoldingsItemToJSON } from './ListBuyerVaultMarketHoldingsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerVaultMarketHoldingsResponse {
	/** The rows. */
	data: Array<ListBuyerVaultMarketHoldingsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerVaultMarketHoldingsResponseFromJSON(json: any): ListBuyerVaultMarketHoldingsResponse {
	return ListBuyerVaultMarketHoldingsResponseFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketHoldingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketHoldingsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketHoldingsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerVaultMarketHoldingsResponseToJSON(value?: ListBuyerVaultMarketHoldingsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerVaultMarketHoldingsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
