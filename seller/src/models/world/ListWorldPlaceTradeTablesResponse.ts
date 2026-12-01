import { exists } from '../../runtime.ts';
import { ListWorldPlaceTradeTablesItem, ListWorldPlaceTradeTablesItemFromJSON, ListWorldPlaceTradeTablesItemToJSON } from './ListWorldPlaceTradeTablesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldPlaceTradeTablesResponse {
	/** The rows. */
	data: Array<ListWorldPlaceTradeTablesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldPlaceTradeTablesResponseFromJSON(json: any): ListWorldPlaceTradeTablesResponse {
	return ListWorldPlaceTradeTablesResponseFromJSONTyped(json, false);
}
export function ListWorldPlaceTradeTablesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradeTablesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldPlaceTradeTablesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldPlaceTradeTablesResponseToJSON(value?: ListWorldPlaceTradeTablesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldPlaceTradeTablesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
