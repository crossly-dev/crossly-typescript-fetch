import { exists } from '../../runtime.ts';
import { ListWorldGameMineItem, ListWorldGameMineItemFromJSON, ListWorldGameMineItemToJSON } from './ListWorldGameMineItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldGameMineResponse {
	/** The rows. */
	data: Array<ListWorldGameMineItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldGameMineResponseFromJSON(json: any): ListWorldGameMineResponse {
	return ListWorldGameMineResponseFromJSONTyped(json, false);
}
export function ListWorldGameMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGameMineResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldGameMineItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldGameMineResponseToJSON(value?: ListWorldGameMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldGameMineItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
