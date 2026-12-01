import { exists } from '../../runtime.ts';
import { ListJobAppraisalsItem, ListJobAppraisalsItemFromJSON, ListJobAppraisalsItemToJSON } from './ListJobAppraisalsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListJobAppraisalsResponse {
	/** The rows. */
	data: Array<ListJobAppraisalsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListJobAppraisalsResponseFromJSON(json: any): ListJobAppraisalsResponse {
	return ListJobAppraisalsResponseFromJSONTyped(json, false);
}
export function ListJobAppraisalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListJobAppraisalsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListJobAppraisalsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListJobAppraisalsResponseToJSON(value?: ListJobAppraisalsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListJobAppraisalsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
