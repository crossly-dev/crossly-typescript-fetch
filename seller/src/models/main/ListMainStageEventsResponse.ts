import { exists } from '../../runtime.ts';
import { ListMainStageEventsItem, ListMainStageEventsItemFromJSON, ListMainStageEventsItemToJSON } from './ListMainStageEventsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMainStageEventsResponse {
	/** The rows. */
	data: Array<ListMainStageEventsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMainStageEventsResponseFromJSON(json: any): ListMainStageEventsResponse {
	return ListMainStageEventsResponseFromJSONTyped(json, false);
}
export function ListMainStageEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMainStageEventsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMainStageEventsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMainStageEventsResponseToJSON(value?: ListMainStageEventsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMainStageEventsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
