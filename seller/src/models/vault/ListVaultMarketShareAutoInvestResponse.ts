import { exists } from '../../runtime.ts';
import { ListVaultMarketShareAutoInvestItem, ListVaultMarketShareAutoInvestItemFromJSON, ListVaultMarketShareAutoInvestItemToJSON } from './ListVaultMarketShareAutoInvestItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketShareAutoInvestResponse {
	/** The rows. */
	data: Array<ListVaultMarketShareAutoInvestItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketShareAutoInvestResponseFromJSON(json: any): ListVaultMarketShareAutoInvestResponse {
	return ListVaultMarketShareAutoInvestResponseFromJSONTyped(json, false);
}
export function ListVaultMarketShareAutoInvestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareAutoInvestResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketShareAutoInvestItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketShareAutoInvestResponseToJSON(value?: ListVaultMarketShareAutoInvestResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketShareAutoInvestItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
