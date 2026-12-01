import { exists } from '../../runtime.ts';
import { ListWorldStaffShiftsItem, ListWorldStaffShiftsItemFromJSON, ListWorldStaffShiftsItemToJSON } from './ListWorldStaffShiftsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldStaffShiftsResponse {
	/** The rows. */
	data: Array<ListWorldStaffShiftsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldStaffShiftsResponseFromJSON(json: any): ListWorldStaffShiftsResponse {
	return ListWorldStaffShiftsResponseFromJSONTyped(json, false);
}
export function ListWorldStaffShiftsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffShiftsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldStaffShiftsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldStaffShiftsResponseToJSON(value?: ListWorldStaffShiftsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldStaffShiftsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
