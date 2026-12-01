import { exists } from '../../runtime.ts';
import { ListVaultMarketAdlPositionsItem, ListVaultMarketAdlPositionsItemFromJSON, ListVaultMarketAdlPositionsItemToJSON } from './ListVaultMarketAdlPositionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketAdlPositionsResponse {
	/** The rows. */
	data: Array<ListVaultMarketAdlPositionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketAdlPositionsResponseFromJSON(json: any): ListVaultMarketAdlPositionsResponse {
	return ListVaultMarketAdlPositionsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketAdlPositionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAdlPositionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketAdlPositionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketAdlPositionsResponseToJSON(value?: ListVaultMarketAdlPositionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketAdlPositionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
