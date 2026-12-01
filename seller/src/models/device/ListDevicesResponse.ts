import { exists } from '../../runtime.ts';
import { ListDevicesItem, ListDevicesItemFromJSON, ListDevicesItemToJSON } from './ListDevicesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListDevicesResponse {
	/** The rows. */
	data: Array<ListDevicesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListDevicesResponseFromJSON(json: any): ListDevicesResponse {
	return ListDevicesResponseFromJSONTyped(json, false);
}
export function ListDevicesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDevicesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListDevicesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListDevicesResponseToJSON(value?: ListDevicesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListDevicesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
