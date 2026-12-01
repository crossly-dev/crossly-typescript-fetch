import { exists } from '../../runtime.ts';
import { ListTcgTournamentsItem, ListTcgTournamentsItemFromJSON, ListTcgTournamentsItemToJSON } from './ListTcgTournamentsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListTcgTournamentsResponse {
	/** The rows. */
	data: Array<ListTcgTournamentsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListTcgTournamentsResponseFromJSON(json: any): ListTcgTournamentsResponse {
	return ListTcgTournamentsResponseFromJSONTyped(json, false);
}
export function ListTcgTournamentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgTournamentsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListTcgTournamentsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListTcgTournamentsResponseToJSON(value?: ListTcgTournamentsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListTcgTournamentsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
