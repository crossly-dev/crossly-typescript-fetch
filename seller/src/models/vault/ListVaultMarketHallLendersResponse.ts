import { exists } from '../../runtime.ts';
import { ListVaultMarketHallLendersItem, ListVaultMarketHallLendersItemFromJSON, ListVaultMarketHallLendersItemToJSON } from './ListVaultMarketHallLendersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketHallLendersResponse {
	/** The rows. */
	data: Array<ListVaultMarketHallLendersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketHallLendersResponseFromJSON(json: any): ListVaultMarketHallLendersResponse {
	return ListVaultMarketHallLendersResponseFromJSONTyped(json, false);
}
export function ListVaultMarketHallLendersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHallLendersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketHallLendersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketHallLendersResponseToJSON(value?: ListVaultMarketHallLendersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketHallLendersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
