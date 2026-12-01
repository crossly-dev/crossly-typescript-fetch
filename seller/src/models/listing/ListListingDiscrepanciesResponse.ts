import { exists } from '../../runtime.ts';
import { ListListingDiscrepanciesItem, ListListingDiscrepanciesItemFromJSON, ListListingDiscrepanciesItemToJSON } from './ListListingDiscrepanciesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListListingDiscrepanciesResponse {
	/** The rows. */
	data: Array<ListListingDiscrepanciesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListListingDiscrepanciesResponseFromJSON(json: any): ListListingDiscrepanciesResponse {
	return ListListingDiscrepanciesResponseFromJSONTyped(json, false);
}
export function ListListingDiscrepanciesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingDiscrepanciesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListListingDiscrepanciesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListListingDiscrepanciesResponseToJSON(value?: ListListingDiscrepanciesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListListingDiscrepanciesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
