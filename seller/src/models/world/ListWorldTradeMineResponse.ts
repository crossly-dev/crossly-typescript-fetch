import { exists } from '../../runtime.ts';
import { ListWorldTradeMineItem, ListWorldTradeMineItemFromJSON, ListWorldTradeMineItemToJSON } from './ListWorldTradeMineItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldTradeMineResponse {
	/** The rows. */
	data: Array<ListWorldTradeMineItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldTradeMineResponseFromJSON(json: any): ListWorldTradeMineResponse {
	return ListWorldTradeMineResponseFromJSONTyped(json, false);
}
export function ListWorldTradeMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTradeMineResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldTradeMineItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldTradeMineResponseToJSON(value?: ListWorldTradeMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldTradeMineItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
