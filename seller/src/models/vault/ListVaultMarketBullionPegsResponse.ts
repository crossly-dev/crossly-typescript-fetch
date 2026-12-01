import { exists } from '../../runtime.ts';
import { ListVaultMarketBullionPegsItem, ListVaultMarketBullionPegsItemFromJSON, ListVaultMarketBullionPegsItemToJSON } from './ListVaultMarketBullionPegsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketBullionPegsResponse {
	/** The rows. */
	data: Array<ListVaultMarketBullionPegsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketBullionPegsResponseFromJSON(json: any): ListVaultMarketBullionPegsResponse {
	return ListVaultMarketBullionPegsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketBullionPegsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBullionPegsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketBullionPegsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketBullionPegsResponseToJSON(value?: ListVaultMarketBullionPegsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketBullionPegsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
