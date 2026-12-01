import { exists } from '../../runtime.ts';
import { ListVaultMarketIndexMembersItem, ListVaultMarketIndexMembersItemFromJSON, ListVaultMarketIndexMembersItemToJSON } from './ListVaultMarketIndexMembersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketIndexMembersResponse {
	/** The rows. */
	data: Array<ListVaultMarketIndexMembersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketIndexMembersResponseFromJSON(json: any): ListVaultMarketIndexMembersResponse {
	return ListVaultMarketIndexMembersResponseFromJSONTyped(json, false);
}
export function ListVaultMarketIndexMembersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexMembersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketIndexMembersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketIndexMembersResponseToJSON(value?: ListVaultMarketIndexMembersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketIndexMembersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
