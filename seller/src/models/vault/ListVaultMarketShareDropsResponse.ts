import { exists } from '../../runtime.ts';
import { ListVaultMarketShareDropsItem, ListVaultMarketShareDropsItemFromJSON, ListVaultMarketShareDropsItemToJSON } from './ListVaultMarketShareDropsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketShareDropsResponse {
	/** The rows. */
	data: Array<ListVaultMarketShareDropsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketShareDropsResponseFromJSON(json: any): ListVaultMarketShareDropsResponse {
	return ListVaultMarketShareDropsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketShareDropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareDropsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketShareDropsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketShareDropsResponseToJSON(value?: ListVaultMarketShareDropsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketShareDropsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
