import { exists } from '../../runtime.ts';
import { ListCompWatchlistRecentItem, ListCompWatchlistRecentItemFromJSON, ListCompWatchlistRecentItemToJSON } from './ListCompWatchlistRecentItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCompWatchlistRecentResponse {
	/** The rows. */
	data: Array<ListCompWatchlistRecentItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCompWatchlistRecentResponseFromJSON(json: any): ListCompWatchlistRecentResponse {
	return ListCompWatchlistRecentResponseFromJSONTyped(json, false);
}
export function ListCompWatchlistRecentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCompWatchlistRecentResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCompWatchlistRecentItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCompWatchlistRecentResponseToJSON(value?: ListCompWatchlistRecentResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCompWatchlistRecentItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
