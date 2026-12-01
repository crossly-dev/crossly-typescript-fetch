import { exists } from '../../runtime.ts';
import { ListBreaksItem, ListBreaksItemFromJSON, ListBreaksItemToJSON } from './ListBreaksItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBreaksResponse {
	/** The rows. */
	data: Array<ListBreaksItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBreaksResponseFromJSON(json: any): ListBreaksResponse {
	return ListBreaksResponseFromJSONTyped(json, false);
}
export function ListBreaksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBreaksResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBreaksItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBreaksResponseToJSON(value?: ListBreaksResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBreaksItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
