import { exists } from '../../runtime.ts';
import { ListWorldJobBoardItem, ListWorldJobBoardItemFromJSON, ListWorldJobBoardItemToJSON } from './ListWorldJobBoardItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldJobBoardResponse {
	/** The rows. */
	data: Array<ListWorldJobBoardItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldJobBoardResponseFromJSON(json: any): ListWorldJobBoardResponse {
	return ListWorldJobBoardResponseFromJSONTyped(json, false);
}
export function ListWorldJobBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldJobBoardResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldJobBoardItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldJobBoardResponseToJSON(value?: ListWorldJobBoardResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldJobBoardItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
