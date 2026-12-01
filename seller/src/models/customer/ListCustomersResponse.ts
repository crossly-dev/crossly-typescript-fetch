import { exists } from '../../runtime.ts';
import { ListCustomersItem, ListCustomersItemFromJSON, ListCustomersItemToJSON } from './ListCustomersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCustomersResponse {
	/** The rows. */
	data: Array<ListCustomersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCustomersResponseFromJSON(json: any): ListCustomersResponse {
	return ListCustomersResponseFromJSONTyped(json, false);
}
export function ListCustomersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCustomersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCustomersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCustomersResponseToJSON(value?: ListCustomersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCustomersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
