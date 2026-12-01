import { exists } from '../../runtime.ts';
import { ListWorldMeNotificationOptInsItem, ListWorldMeNotificationOptInsItemFromJSON, ListWorldMeNotificationOptInsItemToJSON } from './ListWorldMeNotificationOptInsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldMeNotificationOptInsResponse {
	/** The rows. */
	data: Array<ListWorldMeNotificationOptInsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldMeNotificationOptInsResponseFromJSON(json: any): ListWorldMeNotificationOptInsResponse {
	return ListWorldMeNotificationOptInsResponseFromJSONTyped(json, false);
}
export function ListWorldMeNotificationOptInsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMeNotificationOptInsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldMeNotificationOptInsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldMeNotificationOptInsResponseToJSON(value?: ListWorldMeNotificationOptInsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldMeNotificationOptInsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
