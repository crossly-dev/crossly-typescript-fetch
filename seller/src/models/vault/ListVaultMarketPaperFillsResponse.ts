import { exists } from '../../runtime.ts';
import { ListVaultMarketPaperFillsItem, ListVaultMarketPaperFillsItemFromJSON, ListVaultMarketPaperFillsItemToJSON } from './ListVaultMarketPaperFillsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketPaperFillsResponse {
	/** The rows. */
	data: Array<ListVaultMarketPaperFillsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketPaperFillsResponseFromJSON(json: any): ListVaultMarketPaperFillsResponse {
	return ListVaultMarketPaperFillsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketPaperFillsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPaperFillsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketPaperFillsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketPaperFillsResponseToJSON(value?: ListVaultMarketPaperFillsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketPaperFillsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
