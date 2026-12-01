import { exists } from '../../runtime.ts';
import { ListCalendarItem, ListCalendarItemFromJSON, ListCalendarItemToJSON } from './ListCalendarItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCalendarResponse {
	/** The rows. */
	data: Array<ListCalendarItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCalendarResponseFromJSON(json: any): ListCalendarResponse {
	return ListCalendarResponseFromJSONTyped(json, false);
}
export function ListCalendarResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCalendarResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCalendarItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCalendarResponseToJSON(value?: ListCalendarResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCalendarItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
