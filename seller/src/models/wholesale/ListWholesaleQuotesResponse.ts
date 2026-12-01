import { exists } from '../../runtime.ts';
import { ListWholesaleQuotesItem, ListWholesaleQuotesItemFromJSON, ListWholesaleQuotesItemToJSON } from './ListWholesaleQuotesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWholesaleQuotesResponse {
	/** The rows. */
	data: Array<ListWholesaleQuotesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWholesaleQuotesResponseFromJSON(json: any): ListWholesaleQuotesResponse {
	return ListWholesaleQuotesResponseFromJSONTyped(json, false);
}
export function ListWholesaleQuotesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleQuotesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWholesaleQuotesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWholesaleQuotesResponseToJSON(value?: ListWholesaleQuotesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWholesaleQuotesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
