import { exists } from '../../runtime.ts';
import { ListBuyerVaultMarketInstantExitItem, ListBuyerVaultMarketInstantExitItemFromJSON, ListBuyerVaultMarketInstantExitItemToJSON } from './ListBuyerVaultMarketInstantExitItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerVaultMarketInstantExitResponse {
	/** The rows. */
	data: Array<ListBuyerVaultMarketInstantExitItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerVaultMarketInstantExitResponseFromJSON(json: any): ListBuyerVaultMarketInstantExitResponse {
	return ListBuyerVaultMarketInstantExitResponseFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketInstantExitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketInstantExitResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketInstantExitItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerVaultMarketInstantExitResponseToJSON(value?: ListBuyerVaultMarketInstantExitResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerVaultMarketInstantExitItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
