import { exists } from '../../runtime.ts';
import { ListActionLogItem, ListActionLogItemFromJSON, ListActionLogItemToJSON } from './ListActionLogItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListActionLogResponse {
	/** The rows. */
	data: Array<ListActionLogItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListActionLogResponseFromJSON(json: any): ListActionLogResponse {
	return ListActionLogResponseFromJSONTyped(json, false);
}
export function ListActionLogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListActionLogItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListActionLogResponseToJSON(value?: ListActionLogResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListActionLogItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
