import { exists } from '../../runtime.ts';
import { ListBrandingDropsItem, ListBrandingDropsItemFromJSON, ListBrandingDropsItemToJSON } from './ListBrandingDropsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBrandingDropsResponse {
	/** The rows. */
	data: Array<ListBrandingDropsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBrandingDropsResponseFromJSON(json: any): ListBrandingDropsResponse {
	return ListBrandingDropsResponseFromJSONTyped(json, false);
}
export function ListBrandingDropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBrandingDropsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBrandingDropsResponseToJSON(value?: ListBrandingDropsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBrandingDropsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
