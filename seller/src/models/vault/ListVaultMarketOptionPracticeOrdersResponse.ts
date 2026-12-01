import { exists } from '../../runtime.ts';
import { ListVaultMarketOptionPracticeOrdersItem, ListVaultMarketOptionPracticeOrdersItemFromJSON, ListVaultMarketOptionPracticeOrdersItemToJSON } from './ListVaultMarketOptionPracticeOrdersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketOptionPracticeOrdersResponse {
	/** The rows. */
	data: Array<ListVaultMarketOptionPracticeOrdersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketOptionPracticeOrdersResponseFromJSON(json: any): ListVaultMarketOptionPracticeOrdersResponse {
	return ListVaultMarketOptionPracticeOrdersResponseFromJSONTyped(json, false);
}
export function ListVaultMarketOptionPracticeOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionPracticeOrdersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionPracticeOrdersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketOptionPracticeOrdersResponseToJSON(value?: ListVaultMarketOptionPracticeOrdersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketOptionPracticeOrdersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
