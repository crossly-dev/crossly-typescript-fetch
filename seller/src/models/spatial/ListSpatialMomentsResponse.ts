import { exists } from '../../runtime.ts';
import { ListSpatialMomentsItem, ListSpatialMomentsItemFromJSON, ListSpatialMomentsItemToJSON } from './ListSpatialMomentsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSpatialMomentsResponse {
	/** The rows. */
	data: Array<ListSpatialMomentsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSpatialMomentsResponseFromJSON(json: any): ListSpatialMomentsResponse {
	return ListSpatialMomentsResponseFromJSONTyped(json, false);
}
export function ListSpatialMomentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialMomentsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSpatialMomentsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSpatialMomentsResponseToJSON(value?: ListSpatialMomentsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSpatialMomentsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
