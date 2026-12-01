import { exists } from '../../runtime.ts';
import { ListVaultMarketGradingOrdersItem, ListVaultMarketGradingOrdersItemFromJSON, ListVaultMarketGradingOrdersItemToJSON } from './ListVaultMarketGradingOrdersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketGradingOrdersResponse {
	/** The rows. */
	data: Array<ListVaultMarketGradingOrdersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketGradingOrdersResponseFromJSON(json: any): ListVaultMarketGradingOrdersResponse {
	return ListVaultMarketGradingOrdersResponseFromJSONTyped(json, false);
}
export function ListVaultMarketGradingOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradingOrdersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketGradingOrdersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketGradingOrdersResponseToJSON(value?: ListVaultMarketGradingOrdersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketGradingOrdersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
