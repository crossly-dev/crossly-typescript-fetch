import { exists } from '../../runtime.ts';
import { ListDeviceActivityItem, ListDeviceActivityItemFromJSON, ListDeviceActivityItemToJSON } from './ListDeviceActivityItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListDeviceActivityResponse {
	/** The rows. */
	data: Array<ListDeviceActivityItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListDeviceActivityResponseFromJSON(json: any): ListDeviceActivityResponse {
	return ListDeviceActivityResponseFromJSONTyped(json, false);
}
export function ListDeviceActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeviceActivityResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListDeviceActivityItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListDeviceActivityResponseToJSON(value?: ListDeviceActivityResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListDeviceActivityItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
