import { exists } from '../../runtime.ts';
import { ListBuyerVaultMarketOptionStrategiesItem, ListBuyerVaultMarketOptionStrategiesItemFromJSON, ListBuyerVaultMarketOptionStrategiesItemToJSON } from './ListBuyerVaultMarketOptionStrategiesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerVaultMarketOptionStrategiesResponse {
	/** The rows. */
	data: Array<ListBuyerVaultMarketOptionStrategiesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerVaultMarketOptionStrategiesResponseFromJSON(json: any): ListBuyerVaultMarketOptionStrategiesResponse {
	return ListBuyerVaultMarketOptionStrategiesResponseFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketOptionStrategiesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketOptionStrategiesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketOptionStrategiesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerVaultMarketOptionStrategiesResponseToJSON(value?: ListBuyerVaultMarketOptionStrategiesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerVaultMarketOptionStrategiesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
