import { exists } from '../../runtime.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
import { SearchInventoryUnitsItem, SearchInventoryUnitsItemFromJSON, SearchInventoryUnitsItemToJSON } from './SearchInventoryUnitsItem.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface SearchInventoryUnitsResponse {
	/** The rows. */
	data: Array<SearchInventoryUnitsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function SearchInventoryUnitsResponseFromJSON(json: any): SearchInventoryUnitsResponse {
	return SearchInventoryUnitsResponseFromJSONTyped(json, false);
}
export function SearchInventoryUnitsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SearchInventoryUnitsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(SearchInventoryUnitsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function SearchInventoryUnitsResponseToJSON(value?: SearchInventoryUnitsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(SearchInventoryUnitsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
