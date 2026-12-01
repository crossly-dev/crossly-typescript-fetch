import { exists } from '../../runtime.ts';
import { ListReferenceCountriesItem, ListReferenceCountriesItemFromJSON, ListReferenceCountriesItemToJSON } from './ListReferenceCountriesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListReferenceCountriesResponse {
	/** The rows. */
	data: Array<ListReferenceCountriesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListReferenceCountriesResponseFromJSON(json: any): ListReferenceCountriesResponse {
	return ListReferenceCountriesResponseFromJSONTyped(json, false);
}
export function ListReferenceCountriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListReferenceCountriesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListReferenceCountriesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListReferenceCountriesResponseToJSON(value?: ListReferenceCountriesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListReferenceCountriesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
