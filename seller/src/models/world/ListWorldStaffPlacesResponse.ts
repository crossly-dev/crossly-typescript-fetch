import { exists } from '../../runtime.ts';
import { ListWorldStaffPlacesItem, ListWorldStaffPlacesItemFromJSON, ListWorldStaffPlacesItemToJSON } from './ListWorldStaffPlacesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldStaffPlacesResponse {
	/** The rows. */
	data: Array<ListWorldStaffPlacesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldStaffPlacesResponseFromJSON(json: any): ListWorldStaffPlacesResponse {
	return ListWorldStaffPlacesResponseFromJSONTyped(json, false);
}
export function ListWorldStaffPlacesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffPlacesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldStaffPlacesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldStaffPlacesResponseToJSON(value?: ListWorldStaffPlacesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldStaffPlacesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
