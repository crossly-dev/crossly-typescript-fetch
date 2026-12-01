import { exists } from '../../runtime.ts';
import { ListVaultMarketFollowFollowingItem, ListVaultMarketFollowFollowingItemFromJSON, ListVaultMarketFollowFollowingItemToJSON } from './ListVaultMarketFollowFollowingItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketFollowFollowingResponse {
	/** The rows. */
	data: Array<ListVaultMarketFollowFollowingItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketFollowFollowingResponseFromJSON(json: any): ListVaultMarketFollowFollowingResponse {
	return ListVaultMarketFollowFollowingResponseFromJSONTyped(json, false);
}
export function ListVaultMarketFollowFollowingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFollowingResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketFollowFollowingItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketFollowFollowingResponseToJSON(value?: ListVaultMarketFollowFollowingResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketFollowFollowingItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
