import { exists } from '../../runtime.ts';
import { ListGameResultMineItem, ListGameResultMineItemFromJSON, ListGameResultMineItemToJSON } from './ListGameResultMineItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListGameResultMineResponse {
	/** The rows. */
	data: Array<ListGameResultMineItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListGameResultMineResponseFromJSON(json: any): ListGameResultMineResponse {
	return ListGameResultMineResponseFromJSONTyped(json, false);
}
export function ListGameResultMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameResultMineResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListGameResultMineItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListGameResultMineResponseToJSON(value?: ListGameResultMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListGameResultMineItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
