import { exists } from '../../runtime.ts';
import { ListSpatialEmployeeSessionsItem, ListSpatialEmployeeSessionsItemFromJSON, ListSpatialEmployeeSessionsItemToJSON } from './ListSpatialEmployeeSessionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSpatialEmployeeSessionsResponse {
	/** The rows. */
	data: Array<ListSpatialEmployeeSessionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSpatialEmployeeSessionsResponseFromJSON(json: any): ListSpatialEmployeeSessionsResponse {
	return ListSpatialEmployeeSessionsResponseFromJSONTyped(json, false);
}
export function ListSpatialEmployeeSessionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialEmployeeSessionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSpatialEmployeeSessionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSpatialEmployeeSessionsResponseToJSON(value?: ListSpatialEmployeeSessionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSpatialEmployeeSessionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
