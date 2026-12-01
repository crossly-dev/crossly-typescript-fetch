import { exists } from '../../runtime.ts';
import { ListVaultMarketShareBasketsItem, ListVaultMarketShareBasketsItemFromJSON, ListVaultMarketShareBasketsItemToJSON } from './ListVaultMarketShareBasketsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketShareBasketsResponse {
	/** The rows. */
	data: Array<ListVaultMarketShareBasketsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketShareBasketsResponseFromJSON(json: any): ListVaultMarketShareBasketsResponse {
	return ListVaultMarketShareBasketsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketShareBasketsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareBasketsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketShareBasketsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketShareBasketsResponseToJSON(value?: ListVaultMarketShareBasketsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketShareBasketsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
