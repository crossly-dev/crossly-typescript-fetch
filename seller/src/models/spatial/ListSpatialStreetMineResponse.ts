import { exists } from '../../runtime.ts';
import { ListSpatialStreetMineItem, ListSpatialStreetMineItemFromJSON, ListSpatialStreetMineItemToJSON } from './ListSpatialStreetMineItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSpatialStreetMineResponse {
	/** The rows. */
	data: Array<ListSpatialStreetMineItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSpatialStreetMineResponseFromJSON(json: any): ListSpatialStreetMineResponse {
	return ListSpatialStreetMineResponseFromJSONTyped(json, false);
}
export function ListSpatialStreetMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialStreetMineResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSpatialStreetMineItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSpatialStreetMineResponseToJSON(value?: ListSpatialStreetMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSpatialStreetMineItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
