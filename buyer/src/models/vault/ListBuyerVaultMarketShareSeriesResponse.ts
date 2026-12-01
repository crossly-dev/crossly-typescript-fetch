import { exists } from '../../runtime.ts';
import { ListBuyerVaultMarketShareSeriesItem, ListBuyerVaultMarketShareSeriesItemFromJSON, ListBuyerVaultMarketShareSeriesItemToJSON } from './ListBuyerVaultMarketShareSeriesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerVaultMarketShareSeriesResponse {
	/** The rows. */
	data: Array<ListBuyerVaultMarketShareSeriesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerVaultMarketShareSeriesResponseFromJSON(json: any): ListBuyerVaultMarketShareSeriesResponse {
	return ListBuyerVaultMarketShareSeriesResponseFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketShareSeriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareSeriesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketShareSeriesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerVaultMarketShareSeriesResponseToJSON(value?: ListBuyerVaultMarketShareSeriesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerVaultMarketShareSeriesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
