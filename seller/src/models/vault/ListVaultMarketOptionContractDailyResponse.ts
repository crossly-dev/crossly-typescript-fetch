import { exists } from '../../runtime.ts';
import { ListVaultMarketOptionContractDailyItem, ListVaultMarketOptionContractDailyItemFromJSON, ListVaultMarketOptionContractDailyItemToJSON } from './ListVaultMarketOptionContractDailyItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketOptionContractDailyResponse {
	/** The rows. */
	data: Array<ListVaultMarketOptionContractDailyItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketOptionContractDailyResponseFromJSON(json: any): ListVaultMarketOptionContractDailyResponse {
	return ListVaultMarketOptionContractDailyResponseFromJSONTyped(json, false);
}
export function ListVaultMarketOptionContractDailyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionContractDailyResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionContractDailyItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketOptionContractDailyResponseToJSON(value?: ListVaultMarketOptionContractDailyResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketOptionContractDailyItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
