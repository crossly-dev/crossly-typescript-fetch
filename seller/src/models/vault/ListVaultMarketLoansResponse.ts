import { exists } from '../../runtime.ts';
import { ListVaultMarketLoansItem, ListVaultMarketLoansItemFromJSON, ListVaultMarketLoansItemToJSON } from './ListVaultMarketLoansItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketLoansResponse {
	/** The rows. */
	data: Array<ListVaultMarketLoansItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketLoansResponseFromJSON(json: any): ListVaultMarketLoansResponse {
	return ListVaultMarketLoansResponseFromJSONTyped(json, false);
}
export function ListVaultMarketLoansResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLoansResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketLoansItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketLoansResponseToJSON(value?: ListVaultMarketLoansResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketLoansItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
