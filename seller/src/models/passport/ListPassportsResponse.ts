import { exists } from '../../runtime.ts';
import { ListPassportsItem, ListPassportsItemFromJSON, ListPassportsItemToJSON } from './ListPassportsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListPassportsResponse {
	/** The rows. */
	data: Array<ListPassportsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListPassportsResponseFromJSON(json: any): ListPassportsResponse {
	return ListPassportsResponseFromJSONTyped(json, false);
}
export function ListPassportsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPassportsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListPassportsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListPassportsResponseToJSON(value?: ListPassportsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListPassportsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
