import { exists } from '../../runtime.ts';
import { ListVaultMarketOptionPracticeFillsItem, ListVaultMarketOptionPracticeFillsItemFromJSON, ListVaultMarketOptionPracticeFillsItemToJSON } from './ListVaultMarketOptionPracticeFillsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketOptionPracticeFillsResponse {
	/** The rows. */
	data: Array<ListVaultMarketOptionPracticeFillsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketOptionPracticeFillsResponseFromJSON(json: any): ListVaultMarketOptionPracticeFillsResponse {
	return ListVaultMarketOptionPracticeFillsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketOptionPracticeFillsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionPracticeFillsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionPracticeFillsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketOptionPracticeFillsResponseToJSON(value?: ListVaultMarketOptionPracticeFillsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketOptionPracticeFillsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
