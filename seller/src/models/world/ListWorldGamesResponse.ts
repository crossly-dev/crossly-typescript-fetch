import { exists } from '../../runtime.ts';
import { ListWorldGamesItem, ListWorldGamesItemFromJSON, ListWorldGamesItemToJSON } from './ListWorldGamesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldGamesResponse {
	/** The rows. */
	data: Array<ListWorldGamesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldGamesResponseFromJSON(json: any): ListWorldGamesResponse {
	return ListWorldGamesResponseFromJSONTyped(json, false);
}
export function ListWorldGamesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGamesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldGamesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldGamesResponseToJSON(value?: ListWorldGamesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldGamesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
