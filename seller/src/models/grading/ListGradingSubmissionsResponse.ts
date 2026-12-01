import { exists } from '../../runtime.ts';
import { ListGradingSubmissionsItem, ListGradingSubmissionsItemFromJSON, ListGradingSubmissionsItemToJSON } from './ListGradingSubmissionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListGradingSubmissionsResponse {
	/** The rows. */
	data: Array<ListGradingSubmissionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListGradingSubmissionsResponseFromJSON(json: any): ListGradingSubmissionsResponse {
	return ListGradingSubmissionsResponseFromJSONTyped(json, false);
}
export function ListGradingSubmissionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGradingSubmissionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListGradingSubmissionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListGradingSubmissionsResponseToJSON(value?: ListGradingSubmissionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListGradingSubmissionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
