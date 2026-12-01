import { exists } from '../../runtime.ts';
import { ListToolboxMineItem, ListToolboxMineItemFromJSON, ListToolboxMineItemToJSON } from './ListToolboxMineItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListToolboxMineResponse {
	/** The rows. */
	data: Array<ListToolboxMineItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListToolboxMineResponseFromJSON(json: any): ListToolboxMineResponse {
	return ListToolboxMineResponseFromJSONTyped(json, false);
}
export function ListToolboxMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxMineResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListToolboxMineItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListToolboxMineResponseToJSON(value?: ListToolboxMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListToolboxMineItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
