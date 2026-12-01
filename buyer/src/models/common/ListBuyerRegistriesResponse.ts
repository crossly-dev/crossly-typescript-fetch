import { exists } from '../../runtime.ts';
import { ListBuyerRegistriesItem, ListBuyerRegistriesItemFromJSON, ListBuyerRegistriesItemToJSON } from './ListBuyerRegistriesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerRegistriesResponse {
	/** The rows. */
	data: Array<ListBuyerRegistriesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerRegistriesResponseFromJSON(json: any): ListBuyerRegistriesResponse {
	return ListBuyerRegistriesResponseFromJSONTyped(json, false);
}
export function ListBuyerRegistriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerRegistriesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerRegistriesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerRegistriesResponseToJSON(value?: ListBuyerRegistriesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerRegistriesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
