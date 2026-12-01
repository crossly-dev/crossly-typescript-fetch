import { exists } from '../../runtime.ts';
import { ListLiveShipmentsItem, ListLiveShipmentsItemFromJSON, ListLiveShipmentsItemToJSON } from './ListLiveShipmentsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListLiveShipmentsResponse {
	/** The rows. */
	data: Array<ListLiveShipmentsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListLiveShipmentsResponseFromJSON(json: any): ListLiveShipmentsResponse {
	return ListLiveShipmentsResponseFromJSONTyped(json, false);
}
export function ListLiveShipmentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveShipmentsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListLiveShipmentsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListLiveShipmentsResponseToJSON(value?: ListLiveShipmentsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListLiveShipmentsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
