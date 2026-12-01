import { exists } from '../../runtime.ts';
import { ListInsightByPlatformItem, ListInsightByPlatformItemFromJSON, ListInsightByPlatformItemToJSON } from './ListInsightByPlatformItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListInsightByPlatformResponse {
	/** The rows. */
	data: Array<ListInsightByPlatformItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListInsightByPlatformResponseFromJSON(json: any): ListInsightByPlatformResponse {
	return ListInsightByPlatformResponseFromJSONTyped(json, false);
}
export function ListInsightByPlatformResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInsightByPlatformResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListInsightByPlatformItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListInsightByPlatformResponseToJSON(value?: ListInsightByPlatformResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListInsightByPlatformItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
