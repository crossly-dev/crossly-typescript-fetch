import { exists } from '../../runtime.ts';
import { ListRepricingAssignmentsItem, ListRepricingAssignmentsItemFromJSON, ListRepricingAssignmentsItemToJSON } from './ListRepricingAssignmentsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListRepricingAssignmentsResponse {
	/** The rows. */
	data: Array<ListRepricingAssignmentsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListRepricingAssignmentsResponseFromJSON(json: any): ListRepricingAssignmentsResponse {
	return ListRepricingAssignmentsResponseFromJSONTyped(json, false);
}
export function ListRepricingAssignmentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepricingAssignmentsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListRepricingAssignmentsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListRepricingAssignmentsResponseToJSON(value?: ListRepricingAssignmentsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListRepricingAssignmentsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
