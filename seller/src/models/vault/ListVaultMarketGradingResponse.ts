import { exists } from '../../runtime.ts';
import { ListVaultMarketGradingItem, ListVaultMarketGradingItemFromJSON, ListVaultMarketGradingItemToJSON } from './ListVaultMarketGradingItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketGradingResponse {
	/** The rows. */
	data: Array<ListVaultMarketGradingItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketGradingResponseFromJSON(json: any): ListVaultMarketGradingResponse {
	return ListVaultMarketGradingResponseFromJSONTyped(json, false);
}
export function ListVaultMarketGradingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradingResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketGradingItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketGradingResponseToJSON(value?: ListVaultMarketGradingResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketGradingItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
