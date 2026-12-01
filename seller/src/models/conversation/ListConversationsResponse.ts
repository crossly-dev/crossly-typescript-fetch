import { exists } from '../../runtime.ts';
import { ListConversationsItem, ListConversationsItemFromJSON, ListConversationsItemToJSON } from './ListConversationsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListConversationsResponse {
	/** The rows. */
	data: Array<ListConversationsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListConversationsResponseFromJSON(json: any): ListConversationsResponse {
	return ListConversationsResponseFromJSONTyped(json, false);
}
export function ListConversationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConversationsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListConversationsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListConversationsResponseToJSON(value?: ListConversationsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListConversationsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
