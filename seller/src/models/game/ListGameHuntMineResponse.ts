import { exists } from '../../runtime.ts';
import { ListGameHuntMineItem, ListGameHuntMineItemFromJSON, ListGameHuntMineItemToJSON } from './ListGameHuntMineItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListGameHuntMineResponse {
	/** The rows. */
	data: Array<ListGameHuntMineItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListGameHuntMineResponseFromJSON(json: any): ListGameHuntMineResponse {
	return ListGameHuntMineResponseFromJSONTyped(json, false);
}
export function ListGameHuntMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameHuntMineResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListGameHuntMineItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListGameHuntMineResponseToJSON(value?: ListGameHuntMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListGameHuntMineItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
