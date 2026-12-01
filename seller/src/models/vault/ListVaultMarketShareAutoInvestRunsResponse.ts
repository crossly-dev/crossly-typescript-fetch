import { exists } from '../../runtime.ts';
import { ListVaultMarketShareAutoInvestRunsItem, ListVaultMarketShareAutoInvestRunsItemFromJSON, ListVaultMarketShareAutoInvestRunsItemToJSON } from './ListVaultMarketShareAutoInvestRunsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketShareAutoInvestRunsResponse {
	/** The rows. */
	data: Array<ListVaultMarketShareAutoInvestRunsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketShareAutoInvestRunsResponseFromJSON(json: any): ListVaultMarketShareAutoInvestRunsResponse {
	return ListVaultMarketShareAutoInvestRunsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketShareAutoInvestRunsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareAutoInvestRunsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketShareAutoInvestRunsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketShareAutoInvestRunsResponseToJSON(value?: ListVaultMarketShareAutoInvestRunsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketShareAutoInvestRunsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
