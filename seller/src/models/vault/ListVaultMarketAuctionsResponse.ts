import { exists } from '../../runtime.ts';
import { ListVaultMarketAuctionsItem, ListVaultMarketAuctionsItemFromJSON, ListVaultMarketAuctionsItemToJSON } from './ListVaultMarketAuctionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketAuctionsResponse {
	/** The rows. */
	data: Array<ListVaultMarketAuctionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketAuctionsResponseFromJSON(json: any): ListVaultMarketAuctionsResponse {
	return ListVaultMarketAuctionsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketAuctionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAuctionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketAuctionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketAuctionsResponseToJSON(value?: ListVaultMarketAuctionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketAuctionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
