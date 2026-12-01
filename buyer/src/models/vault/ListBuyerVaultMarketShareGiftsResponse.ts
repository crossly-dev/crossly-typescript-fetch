import { exists } from '../../runtime.ts';
import { ListBuyerVaultMarketShareGiftsItem, ListBuyerVaultMarketShareGiftsItemFromJSON, ListBuyerVaultMarketShareGiftsItemToJSON } from './ListBuyerVaultMarketShareGiftsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerVaultMarketShareGiftsResponse {
	/** The rows. */
	data: Array<ListBuyerVaultMarketShareGiftsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerVaultMarketShareGiftsResponseFromJSON(json: any): ListBuyerVaultMarketShareGiftsResponse {
	return ListBuyerVaultMarketShareGiftsResponseFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketShareGiftsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareGiftsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketShareGiftsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerVaultMarketShareGiftsResponseToJSON(value?: ListBuyerVaultMarketShareGiftsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerVaultMarketShareGiftsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
