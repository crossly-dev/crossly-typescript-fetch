import { exists } from '../../runtime.ts';
import { ListProfileStatsItem, ListProfileStatsItemFromJSON, ListProfileStatsItemToJSON } from './ListProfileStatsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListProfileStatsResponse {
	/** The rows. */
	data: Array<ListProfileStatsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListProfileStatsResponseFromJSON(json: any): ListProfileStatsResponse {
	return ListProfileStatsResponseFromJSONTyped(json, false);
}
export function ListProfileStatsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListProfileStatsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListProfileStatsResponseToJSON(value?: ListProfileStatsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListProfileStatsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
