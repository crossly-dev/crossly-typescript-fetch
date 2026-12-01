import { exists } from '../../runtime.ts';
import { ListWorldFollowingRoomsItem, ListWorldFollowingRoomsItemFromJSON, ListWorldFollowingRoomsItemToJSON } from './ListWorldFollowingRoomsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldFollowingRoomsResponse {
	/** The rows. */
	data: Array<ListWorldFollowingRoomsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldFollowingRoomsResponseFromJSON(json: any): ListWorldFollowingRoomsResponse {
	return ListWorldFollowingRoomsResponseFromJSONTyped(json, false);
}
export function ListWorldFollowingRoomsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldFollowingRoomsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldFollowingRoomsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldFollowingRoomsResponseToJSON(value?: ListWorldFollowingRoomsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldFollowingRoomsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
