import { exists } from '../../runtime.ts';
import { ListDetectedEventEventsItem, ListDetectedEventEventsItemFromJSON, ListDetectedEventEventsItemToJSON } from './ListDetectedEventEventsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListDetectedEventEventsResponse {
	/** The rows. */
	data: Array<ListDetectedEventEventsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListDetectedEventEventsResponseFromJSON(json: any): ListDetectedEventEventsResponse {
	return ListDetectedEventEventsResponseFromJSONTyped(json, false);
}
export function ListDetectedEventEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventEventsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListDetectedEventEventsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListDetectedEventEventsResponseToJSON(value?: ListDetectedEventEventsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListDetectedEventEventsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
