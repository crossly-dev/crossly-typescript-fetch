import { exists } from '../../runtime.ts';
import { ListFestivalsItem, ListFestivalsItemFromJSON, ListFestivalsItemToJSON } from './ListFestivalsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListFestivalsResponse {
	/** The rows. */
	data: Array<ListFestivalsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListFestivalsResponseFromJSON(json: any): ListFestivalsResponse {
	return ListFestivalsResponseFromJSONTyped(json, false);
}
export function ListFestivalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFestivalsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListFestivalsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListFestivalsResponseToJSON(value?: ListFestivalsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListFestivalsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
