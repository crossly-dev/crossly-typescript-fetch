import { exists } from '../../runtime.ts';
import { ListVaultMarketDigestHistoryItem, ListVaultMarketDigestHistoryItemFromJSON, ListVaultMarketDigestHistoryItemToJSON } from './ListVaultMarketDigestHistoryItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketDigestHistoryResponse {
	/** The rows. */
	data: Array<ListVaultMarketDigestHistoryItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketDigestHistoryResponseFromJSON(json: any): ListVaultMarketDigestHistoryResponse {
	return ListVaultMarketDigestHistoryResponseFromJSONTyped(json, false);
}
export function ListVaultMarketDigestHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDigestHistoryResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketDigestHistoryItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketDigestHistoryResponseToJSON(value?: ListVaultMarketDigestHistoryResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketDigestHistoryItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
