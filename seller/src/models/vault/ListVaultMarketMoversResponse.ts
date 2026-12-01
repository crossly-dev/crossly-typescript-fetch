import { exists } from '../../runtime.ts';
import { ListVaultMarketMoversItem, ListVaultMarketMoversItemFromJSON, ListVaultMarketMoversItemToJSON } from './ListVaultMarketMoversItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketMoversResponse {
	/** The rows. */
	data: Array<ListVaultMarketMoversItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketMoversResponseFromJSON(json: any): ListVaultMarketMoversResponse {
	return ListVaultMarketMoversResponseFromJSONTyped(json, false);
}
export function ListVaultMarketMoversResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketMoversResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketMoversItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketMoversResponseToJSON(value?: ListVaultMarketMoversResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketMoversItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
