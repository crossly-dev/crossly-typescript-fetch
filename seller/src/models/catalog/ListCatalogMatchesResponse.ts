import { exists } from '../../runtime.ts';
import { ListCatalogMatchesItem, ListCatalogMatchesItemFromJSON, ListCatalogMatchesItemToJSON } from './ListCatalogMatchesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCatalogMatchesResponse {
	/** The rows. */
	data: Array<ListCatalogMatchesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCatalogMatchesResponseFromJSON(json: any): ListCatalogMatchesResponse {
	return ListCatalogMatchesResponseFromJSONTyped(json, false);
}
export function ListCatalogMatchesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCatalogMatchesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCatalogMatchesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCatalogMatchesResponseToJSON(value?: ListCatalogMatchesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCatalogMatchesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
