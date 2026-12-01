import { exists } from '../../runtime.ts';
import { ListStreetDropsItem, ListStreetDropsItemFromJSON, ListStreetDropsItemToJSON } from './ListStreetDropsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListStreetDropsResponse {
	/** The rows. */
	data: Array<ListStreetDropsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListStreetDropsResponseFromJSON(json: any): ListStreetDropsResponse {
	return ListStreetDropsResponseFromJSONTyped(json, false);
}
export function ListStreetDropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetDropsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListStreetDropsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListStreetDropsResponseToJSON(value?: ListStreetDropsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListStreetDropsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
