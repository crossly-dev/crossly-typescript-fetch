import { exists } from '../../runtime.ts';
import { ListBrandDropsItem, ListBrandDropsItemFromJSON, ListBrandDropsItemToJSON } from './ListBrandDropsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBrandDropsResponse {
	/** The rows. */
	data: Array<ListBrandDropsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBrandDropsResponseFromJSON(json: any): ListBrandDropsResponse {
	return ListBrandDropsResponseFromJSONTyped(json, false);
}
export function ListBrandDropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandDropsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBrandDropsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBrandDropsResponseToJSON(value?: ListBrandDropsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBrandDropsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
