import { exists } from '../../runtime.ts';
import { ListAutomationSharingSchedulesItem, ListAutomationSharingSchedulesItemFromJSON, ListAutomationSharingSchedulesItemToJSON } from './ListAutomationSharingSchedulesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListAutomationSharingSchedulesResponse {
	/** The rows. */
	data: Array<ListAutomationSharingSchedulesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListAutomationSharingSchedulesResponseFromJSON(json: any): ListAutomationSharingSchedulesResponse {
	return ListAutomationSharingSchedulesResponseFromJSONTyped(json, false);
}
export function ListAutomationSharingSchedulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationSharingSchedulesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListAutomationSharingSchedulesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListAutomationSharingSchedulesResponseToJSON(value?: ListAutomationSharingSchedulesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListAutomationSharingSchedulesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
