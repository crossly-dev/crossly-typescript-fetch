import { exists } from '../../runtime.ts';
import { ListActionLogCallsItem, ListActionLogCallsItemFromJSON, ListActionLogCallsItemToJSON } from './ListActionLogCallsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListActionLogCallsResponse {
	/** The rows. */
	data: Array<ListActionLogCallsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListActionLogCallsResponseFromJSON(json: any): ListActionLogCallsResponse {
	return ListActionLogCallsResponseFromJSONTyped(json, false);
}
export function ListActionLogCallsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogCallsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListActionLogCallsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListActionLogCallsResponseToJSON(value?: ListActionLogCallsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListActionLogCallsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
