import { exists } from '../../runtime.ts';
import { ListCompWatchlistsItem, ListCompWatchlistsItemFromJSON, ListCompWatchlistsItemToJSON } from './ListCompWatchlistsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCompWatchlistsResponse {
	/** The rows. */
	data: Array<ListCompWatchlistsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCompWatchlistsResponseFromJSON(json: any): ListCompWatchlistsResponse {
	return ListCompWatchlistsResponseFromJSONTyped(json, false);
}
export function ListCompWatchlistsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCompWatchlistsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCompWatchlistsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCompWatchlistsResponseToJSON(value?: ListCompWatchlistsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCompWatchlistsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
