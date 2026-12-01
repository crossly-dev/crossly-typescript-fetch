import { exists } from '../../runtime.ts';
import { ListVaultMarketDealerPoolFillsItem, ListVaultMarketDealerPoolFillsItemFromJSON, ListVaultMarketDealerPoolFillsItemToJSON } from './ListVaultMarketDealerPoolFillsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketDealerPoolFillsResponse {
	/** The rows. */
	data: Array<ListVaultMarketDealerPoolFillsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketDealerPoolFillsResponseFromJSON(json: any): ListVaultMarketDealerPoolFillsResponse {
	return ListVaultMarketDealerPoolFillsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketDealerPoolFillsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolFillsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketDealerPoolFillsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketDealerPoolFillsResponseToJSON(value?: ListVaultMarketDealerPoolFillsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketDealerPoolFillsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
