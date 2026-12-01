import { exists } from '../../runtime.ts';
import { ListWorldInteractiveCatalogueItem, ListWorldInteractiveCatalogueItemFromJSON, ListWorldInteractiveCatalogueItemToJSON } from './ListWorldInteractiveCatalogueItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldInteractiveCatalogueResponse {
	/** The rows. */
	data: Array<ListWorldInteractiveCatalogueItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldInteractiveCatalogueResponseFromJSON(json: any): ListWorldInteractiveCatalogueResponse {
	return ListWorldInteractiveCatalogueResponseFromJSONTyped(json, false);
}
export function ListWorldInteractiveCatalogueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldInteractiveCatalogueResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldInteractiveCatalogueItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldInteractiveCatalogueResponseToJSON(value?: ListWorldInteractiveCatalogueResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldInteractiveCatalogueItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
