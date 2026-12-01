import { exists } from '../../runtime.ts';
import { ListCreatorCardGamesItem, ListCreatorCardGamesItemFromJSON, ListCreatorCardGamesItemToJSON } from './ListCreatorCardGamesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCreatorCardGamesResponse {
	/** The rows. */
	data: Array<ListCreatorCardGamesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCreatorCardGamesResponseFromJSON(json: any): ListCreatorCardGamesResponse {
	return ListCreatorCardGamesResponseFromJSONTyped(json, false);
}
export function ListCreatorCardGamesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCreatorCardGamesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCreatorCardGamesResponseToJSON(value?: ListCreatorCardGamesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCreatorCardGamesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
