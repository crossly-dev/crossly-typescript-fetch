import { exists } from '../../runtime.ts';
import { ListWorldFriendsItem, ListWorldFriendsItemFromJSON, ListWorldFriendsItemToJSON } from './ListWorldFriendsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldFriendsResponse {
	/** The rows. */
	data: Array<ListWorldFriendsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldFriendsResponseFromJSON(json: any): ListWorldFriendsResponse {
	return ListWorldFriendsResponseFromJSONTyped(json, false);
}
export function ListWorldFriendsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldFriendsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldFriendsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldFriendsResponseToJSON(value?: ListWorldFriendsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldFriendsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
