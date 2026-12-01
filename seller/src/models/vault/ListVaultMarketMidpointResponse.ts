import { exists } from '../../runtime.ts';
import { ListVaultMarketMidpointItem, ListVaultMarketMidpointItemFromJSON, ListVaultMarketMidpointItemToJSON } from './ListVaultMarketMidpointItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketMidpointResponse {
	/** The rows. */
	data: Array<ListVaultMarketMidpointItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketMidpointResponseFromJSON(json: any): ListVaultMarketMidpointResponse {
	return ListVaultMarketMidpointResponseFromJSONTyped(json, false);
}
export function ListVaultMarketMidpointResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketMidpointResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketMidpointItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketMidpointResponseToJSON(value?: ListVaultMarketMidpointResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketMidpointItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
