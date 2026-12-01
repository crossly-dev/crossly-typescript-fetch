import { exists } from '../../runtime.ts';
import { ListWorldBlocksItem, ListWorldBlocksItemFromJSON, ListWorldBlocksItemToJSON } from './ListWorldBlocksItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldBlocksResponse {
	/** The rows. */
	data: Array<ListWorldBlocksItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldBlocksResponseFromJSON(json: any): ListWorldBlocksResponse {
	return ListWorldBlocksResponseFromJSONTyped(json, false);
}
export function ListWorldBlocksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldBlocksResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldBlocksItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldBlocksResponseToJSON(value?: ListWorldBlocksResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldBlocksItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
