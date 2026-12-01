import { exists } from '../../runtime.ts';
import { ListSpatialPublicItem, ListSpatialPublicItemFromJSON, ListSpatialPublicItemToJSON } from './ListSpatialPublicItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSpatialPublicResponse {
	/** The rows. */
	data: Array<ListSpatialPublicItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSpatialPublicResponseFromJSON(json: any): ListSpatialPublicResponse {
	return ListSpatialPublicResponseFromJSONTyped(json, false);
}
export function ListSpatialPublicResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialPublicResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSpatialPublicItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSpatialPublicResponseToJSON(value?: ListSpatialPublicResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSpatialPublicItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
