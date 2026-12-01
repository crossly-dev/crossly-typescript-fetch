import { exists } from '../../runtime.ts';
import { ListVaultMarketRecurringItem, ListVaultMarketRecurringItemFromJSON, ListVaultMarketRecurringItemToJSON } from './ListVaultMarketRecurringItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketRecurringResponse {
	/** The rows. */
	data: Array<ListVaultMarketRecurringItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketRecurringResponseFromJSON(json: any): ListVaultMarketRecurringResponse {
	return ListVaultMarketRecurringResponseFromJSONTyped(json, false);
}
export function ListVaultMarketRecurringResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketRecurringResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketRecurringItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketRecurringResponseToJSON(value?: ListVaultMarketRecurringResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketRecurringItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
