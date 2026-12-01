import { exists } from '../../runtime.ts';
import { ListBuyerVaultMarketOptionNoticesItem, ListBuyerVaultMarketOptionNoticesItemFromJSON, ListBuyerVaultMarketOptionNoticesItemToJSON } from './ListBuyerVaultMarketOptionNoticesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerVaultMarketOptionNoticesResponse {
	/** The rows. */
	data: Array<ListBuyerVaultMarketOptionNoticesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerVaultMarketOptionNoticesResponseFromJSON(json: any): ListBuyerVaultMarketOptionNoticesResponse {
	return ListBuyerVaultMarketOptionNoticesResponseFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketOptionNoticesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketOptionNoticesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketOptionNoticesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerVaultMarketOptionNoticesResponseToJSON(value?: ListBuyerVaultMarketOptionNoticesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerVaultMarketOptionNoticesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
