import { exists } from '../../runtime.ts';
import { ListSpatialEmployeeUsageItem, ListSpatialEmployeeUsageItemFromJSON, ListSpatialEmployeeUsageItemToJSON } from './ListSpatialEmployeeUsageItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSpatialEmployeeUsageResponse {
	/** The rows. */
	data: Array<ListSpatialEmployeeUsageItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSpatialEmployeeUsageResponseFromJSON(json: any): ListSpatialEmployeeUsageResponse {
	return ListSpatialEmployeeUsageResponseFromJSONTyped(json, false);
}
export function ListSpatialEmployeeUsageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialEmployeeUsageResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSpatialEmployeeUsageItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSpatialEmployeeUsageResponseToJSON(value?: ListSpatialEmployeeUsageResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSpatialEmployeeUsageItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
