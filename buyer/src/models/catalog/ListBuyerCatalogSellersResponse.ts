import { exists } from '../../runtime.ts';
import { ListBuyerCatalogSellersItem, ListBuyerCatalogSellersItemFromJSON, ListBuyerCatalogSellersItemToJSON } from './ListBuyerCatalogSellersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerCatalogSellersResponse {
	/** The rows. */
	data: Array<ListBuyerCatalogSellersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerCatalogSellersResponseFromJSON(json: any): ListBuyerCatalogSellersResponse {
	return ListBuyerCatalogSellersResponseFromJSONTyped(json, false);
}
export function ListBuyerCatalogSellersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogSellersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerCatalogSellersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerCatalogSellersResponseToJSON(value?: ListBuyerCatalogSellersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerCatalogSellersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
