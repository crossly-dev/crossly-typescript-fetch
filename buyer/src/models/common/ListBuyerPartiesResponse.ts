import { exists } from '../../runtime.ts';
import { ListBuyerPartiesItem, ListBuyerPartiesItemFromJSON, ListBuyerPartiesItemToJSON } from './ListBuyerPartiesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerPartiesResponse {
	/** The rows. */
	data: Array<ListBuyerPartiesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerPartiesResponseFromJSON(json: any): ListBuyerPartiesResponse {
	return ListBuyerPartiesResponseFromJSONTyped(json, false);
}
export function ListBuyerPartiesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPartiesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerPartiesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerPartiesResponseToJSON(value?: ListBuyerPartiesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerPartiesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
