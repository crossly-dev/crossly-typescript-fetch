import { exists } from '../../runtime.ts';
import { ListBulkBatchesItem, ListBulkBatchesItemFromJSON, ListBulkBatchesItemToJSON } from './ListBulkBatchesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBulkBatchesResponse {
	/** The rows. */
	data: Array<ListBulkBatchesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBulkBatchesResponseFromJSON(json: any): ListBulkBatchesResponse {
	return ListBulkBatchesResponseFromJSONTyped(json, false);
}
export function ListBulkBatchesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBulkBatchesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBulkBatchesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBulkBatchesResponseToJSON(value?: ListBulkBatchesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBulkBatchesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
