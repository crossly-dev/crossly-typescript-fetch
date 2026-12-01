import { exists } from '../../runtime.ts';
import { ListBrandDropListingsItem, ListBrandDropListingsItemFromJSON, ListBrandDropListingsItemToJSON } from './ListBrandDropListingsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBrandDropListingsResponse {
	/** The rows. */
	data: Array<ListBrandDropListingsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBrandDropListingsResponseFromJSON(json: any): ListBrandDropListingsResponse {
	return ListBrandDropListingsResponseFromJSONTyped(json, false);
}
export function ListBrandDropListingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandDropListingsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBrandDropListingsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBrandDropListingsResponseToJSON(value?: ListBrandDropListingsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBrandDropListingsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
