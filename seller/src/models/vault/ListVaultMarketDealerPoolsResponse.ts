import { exists } from '../../runtime.ts';
import { ListVaultMarketDealerPoolsItem, ListVaultMarketDealerPoolsItemFromJSON, ListVaultMarketDealerPoolsItemToJSON } from './ListVaultMarketDealerPoolsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketDealerPoolsResponse {
	/** The rows. */
	data: Array<ListVaultMarketDealerPoolsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketDealerPoolsResponseFromJSON(json: any): ListVaultMarketDealerPoolsResponse {
	return ListVaultMarketDealerPoolsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketDealerPoolsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketDealerPoolsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketDealerPoolsResponseToJSON(value?: ListVaultMarketDealerPoolsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketDealerPoolsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
