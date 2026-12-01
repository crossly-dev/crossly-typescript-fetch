import { exists } from '../../runtime.ts';
import { ListBuyerLiveStreamLineupItem, ListBuyerLiveStreamLineupItemFromJSON, ListBuyerLiveStreamLineupItemToJSON } from './ListBuyerLiveStreamLineupItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerLiveStreamLineupResponse {
	/** The rows. */
	data: Array<ListBuyerLiveStreamLineupItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerLiveStreamLineupResponseFromJSON(json: any): ListBuyerLiveStreamLineupResponse {
	return ListBuyerLiveStreamLineupResponseFromJSONTyped(json, false);
}
export function ListBuyerLiveStreamLineupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLiveStreamLineupResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerLiveStreamLineupItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerLiveStreamLineupResponseToJSON(value?: ListBuyerLiveStreamLineupResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerLiveStreamLineupItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
