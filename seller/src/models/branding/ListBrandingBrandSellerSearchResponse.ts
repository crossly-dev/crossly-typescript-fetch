import { exists } from '../../runtime.ts';
import { ListBrandingBrandSellerSearchItem, ListBrandingBrandSellerSearchItemFromJSON, ListBrandingBrandSellerSearchItemToJSON } from './ListBrandingBrandSellerSearchItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBrandingBrandSellerSearchResponse {
	/** The rows. */
	data: Array<ListBrandingBrandSellerSearchItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBrandingBrandSellerSearchResponseFromJSON(json: any): ListBrandingBrandSellerSearchResponse {
	return ListBrandingBrandSellerSearchResponseFromJSONTyped(json, false);
}
export function ListBrandingBrandSellerSearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingBrandSellerSearchResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBrandingBrandSellerSearchItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBrandingBrandSellerSearchResponseToJSON(value?: ListBrandingBrandSellerSearchResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBrandingBrandSellerSearchItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
