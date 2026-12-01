import { exists } from '../../runtime.ts';
import { ListBuyerCatalogSearchItem, ListBuyerCatalogSearchItemFromJSON, ListBuyerCatalogSearchItemToJSON } from './ListBuyerCatalogSearchItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerCatalogSearchResponse {
	/** The rows. */
	data: Array<ListBuyerCatalogSearchItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerCatalogSearchResponseFromJSON(json: any): ListBuyerCatalogSearchResponse {
	return ListBuyerCatalogSearchResponseFromJSONTyped(json, false);
}
export function ListBuyerCatalogSearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogSearchResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerCatalogSearchItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerCatalogSearchResponseToJSON(value?: ListBuyerCatalogSearchResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerCatalogSearchItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
