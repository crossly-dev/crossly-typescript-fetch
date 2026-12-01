import { exists } from '../../runtime.ts';
import { ListSavedViewsItem, ListSavedViewsItemFromJSON, ListSavedViewsItemToJSON } from './ListSavedViewsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSavedViewsResponse {
	/** The rows. */
	data: Array<ListSavedViewsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSavedViewsResponseFromJSON(json: any): ListSavedViewsResponse {
	return ListSavedViewsResponseFromJSONTyped(json, false);
}
export function ListSavedViewsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSavedViewsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSavedViewsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSavedViewsResponseToJSON(value?: ListSavedViewsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSavedViewsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
