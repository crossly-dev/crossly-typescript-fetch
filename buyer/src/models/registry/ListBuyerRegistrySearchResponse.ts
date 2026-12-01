import { exists } from '../../runtime.ts';
import { ListBuyerRegistrySearchItem, ListBuyerRegistrySearchItemFromJSON, ListBuyerRegistrySearchItemToJSON } from './ListBuyerRegistrySearchItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerRegistrySearchResponse {
	/** The rows. */
	data: Array<ListBuyerRegistrySearchItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerRegistrySearchResponseFromJSON(json: any): ListBuyerRegistrySearchResponse {
	return ListBuyerRegistrySearchResponseFromJSONTyped(json, false);
}
export function ListBuyerRegistrySearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerRegistrySearchResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerRegistrySearchItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerRegistrySearchResponseToJSON(value?: ListBuyerRegistrySearchResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerRegistrySearchItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
