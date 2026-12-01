import { exists } from '../../runtime.ts';
import { ListWorldTradeTableBinderItem, ListWorldTradeTableBinderItemFromJSON, ListWorldTradeTableBinderItemToJSON } from './ListWorldTradeTableBinderItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldTradeTableBinderResponse {
	/** The rows. */
	data: Array<ListWorldTradeTableBinderItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldTradeTableBinderResponseFromJSON(json: any): ListWorldTradeTableBinderResponse {
	return ListWorldTradeTableBinderResponseFromJSONTyped(json, false);
}
export function ListWorldTradeTableBinderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTradeTableBinderResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldTradeTableBinderItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldTradeTableBinderResponseToJSON(value?: ListWorldTradeTableBinderResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldTradeTableBinderItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
