import { exists } from '../../runtime.ts';
import { ListVaultMarketOpeningItem, ListVaultMarketOpeningItemFromJSON, ListVaultMarketOpeningItemToJSON } from './ListVaultMarketOpeningItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketOpeningResponse {
	/** The rows. */
	data: Array<ListVaultMarketOpeningItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketOpeningResponseFromJSON(json: any): ListVaultMarketOpeningResponse {
	return ListVaultMarketOpeningResponseFromJSONTyped(json, false);
}
export function ListVaultMarketOpeningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketOpeningItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketOpeningResponseToJSON(value?: ListVaultMarketOpeningResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketOpeningItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
