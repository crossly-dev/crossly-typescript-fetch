import { exists } from '../../runtime.ts';
import { ListVaultMarketDealerBandsItem, ListVaultMarketDealerBandsItemFromJSON, ListVaultMarketDealerBandsItemToJSON } from './ListVaultMarketDealerBandsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketDealerBandsResponse {
	/** The rows. */
	data: Array<ListVaultMarketDealerBandsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketDealerBandsResponseFromJSON(json: any): ListVaultMarketDealerBandsResponse {
	return ListVaultMarketDealerBandsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketDealerBandsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerBandsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketDealerBandsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketDealerBandsResponseToJSON(value?: ListVaultMarketDealerBandsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketDealerBandsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
