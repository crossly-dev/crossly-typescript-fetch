import { exists } from '../../runtime.ts';
import { ListEventsItem, ListEventsItemFromJSON, ListEventsItemToJSON } from './ListEventsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListEventsResponse {
	/** The rows. */
	data: Array<ListEventsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListEventsResponseFromJSON(json: any): ListEventsResponse {
	return ListEventsResponseFromJSONTyped(json, false);
}
export function ListEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEventsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListEventsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListEventsResponseToJSON(value?: ListEventsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListEventsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
