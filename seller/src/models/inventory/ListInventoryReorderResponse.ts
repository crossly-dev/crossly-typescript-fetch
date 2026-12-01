import { exists } from '../../runtime.ts';
import { ListInventoryReorderItem, ListInventoryReorderItemFromJSON, ListInventoryReorderItemToJSON } from './ListInventoryReorderItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListInventoryReorderResponse {
	/** The rows. */
	data: Array<ListInventoryReorderItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListInventoryReorderResponseFromJSON(json: any): ListInventoryReorderResponse {
	return ListInventoryReorderResponseFromJSONTyped(json, false);
}
export function ListInventoryReorderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryReorderResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListInventoryReorderItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListInventoryReorderResponseToJSON(value?: ListInventoryReorderResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListInventoryReorderItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
