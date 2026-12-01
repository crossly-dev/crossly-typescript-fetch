import { exists } from '../../runtime.ts';
import { ListImportsItem, ListImportsItemFromJSON, ListImportsItemToJSON } from './ListImportsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListImportsResponse {
	/** The rows. */
	data: Array<ListImportsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListImportsResponseFromJSON(json: any): ListImportsResponse {
	return ListImportsResponseFromJSONTyped(json, false);
}
export function ListImportsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListImportsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListImportsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListImportsResponseToJSON(value?: ListImportsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListImportsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
