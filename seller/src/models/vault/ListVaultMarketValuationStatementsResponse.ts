import { exists } from '../../runtime.ts';
import { ListVaultMarketValuationStatementsItem, ListVaultMarketValuationStatementsItemFromJSON, ListVaultMarketValuationStatementsItemToJSON } from './ListVaultMarketValuationStatementsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketValuationStatementsResponse {
	/** The rows. */
	data: Array<ListVaultMarketValuationStatementsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketValuationStatementsResponseFromJSON(json: any): ListVaultMarketValuationStatementsResponse {
	return ListVaultMarketValuationStatementsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketValuationStatementsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketValuationStatementsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketValuationStatementsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketValuationStatementsResponseToJSON(value?: ListVaultMarketValuationStatementsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketValuationStatementsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
