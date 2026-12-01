import { exists } from '../../runtime.ts';
import { ListGameHuntsItem, ListGameHuntsItemFromJSON, ListGameHuntsItemToJSON } from './ListGameHuntsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListGameHuntsResponse {
	/** The rows. */
	data: Array<ListGameHuntsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListGameHuntsResponseFromJSON(json: any): ListGameHuntsResponse {
	return ListGameHuntsResponseFromJSONTyped(json, false);
}
export function ListGameHuntsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameHuntsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListGameHuntsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListGameHuntsResponseToJSON(value?: ListGameHuntsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListGameHuntsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
