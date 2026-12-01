import { exists } from '../../runtime.ts';
import { ListStockxCatalogVariantsItem, ListStockxCatalogVariantsItemFromJSON, ListStockxCatalogVariantsItemToJSON } from './ListStockxCatalogVariantsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListStockxCatalogVariantsResponse {
	/** The rows. */
	data: Array<ListStockxCatalogVariantsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListStockxCatalogVariantsResponseFromJSON(json: any): ListStockxCatalogVariantsResponse {
	return ListStockxCatalogVariantsResponseFromJSONTyped(json, false);
}
export function ListStockxCatalogVariantsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStockxCatalogVariantsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListStockxCatalogVariantsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListStockxCatalogVariantsResponseToJSON(value?: ListStockxCatalogVariantsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListStockxCatalogVariantsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
