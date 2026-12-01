import { exists } from '../../runtime.ts';
import { ListPassportEventsItem, ListPassportEventsItemFromJSON, ListPassportEventsItemToJSON } from './ListPassportEventsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListPassportEventsResponse {
	/** The rows. */
	data: Array<ListPassportEventsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListPassportEventsResponseFromJSON(json: any): ListPassportEventsResponse {
	return ListPassportEventsResponseFromJSONTyped(json, false);
}
export function ListPassportEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPassportEventsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListPassportEventsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListPassportEventsResponseToJSON(value?: ListPassportEventsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListPassportEventsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
