import { exists } from '../../runtime.ts';
import { ListLiveStreamsItem, ListLiveStreamsItemFromJSON, ListLiveStreamsItemToJSON } from './ListLiveStreamsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListLiveStreamsResponse {
	/** The rows. */
	data: Array<ListLiveStreamsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListLiveStreamsResponseFromJSON(json: any): ListLiveStreamsResponse {
	return ListLiveStreamsResponseFromJSONTyped(json, false);
}
export function ListLiveStreamsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListLiveStreamsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListLiveStreamsResponseToJSON(value?: ListLiveStreamsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListLiveStreamsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
