import { exists } from '../../runtime.ts';
import { ListVaultMarketDealerBidsItem, ListVaultMarketDealerBidsItemFromJSON, ListVaultMarketDealerBidsItemToJSON } from './ListVaultMarketDealerBidsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketDealerBidsResponse {
	/** The rows. */
	data: Array<ListVaultMarketDealerBidsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketDealerBidsResponseFromJSON(json: any): ListVaultMarketDealerBidsResponse {
	return ListVaultMarketDealerBidsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketDealerBidsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerBidsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketDealerBidsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketDealerBidsResponseToJSON(value?: ListVaultMarketDealerBidsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketDealerBidsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
