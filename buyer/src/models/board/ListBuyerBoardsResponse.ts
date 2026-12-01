import { exists } from '../../runtime.ts';
import { ListBuyerBoardsItem, ListBuyerBoardsItemFromJSON, ListBuyerBoardsItemToJSON } from './ListBuyerBoardsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerBoardsResponse {
	/** The rows. */
	data: Array<ListBuyerBoardsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerBoardsResponseFromJSON(json: any): ListBuyerBoardsResponse {
	return ListBuyerBoardsResponseFromJSONTyped(json, false);
}
export function ListBuyerBoardsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerBoardsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerBoardsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerBoardsResponseToJSON(value?: ListBuyerBoardsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerBoardsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
