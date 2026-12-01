import { exists } from '../../runtime.ts';
import { ListWorkflowRunsItem, ListWorkflowRunsItemFromJSON, ListWorkflowRunsItemToJSON } from './ListWorkflowRunsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorkflowRunsResponse {
	/** The rows. */
	data: Array<ListWorkflowRunsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorkflowRunsResponseFromJSON(json: any): ListWorkflowRunsResponse {
	return ListWorkflowRunsResponseFromJSONTyped(json, false);
}
export function ListWorkflowRunsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowRunsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorkflowRunsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorkflowRunsResponseToJSON(value?: ListWorkflowRunsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorkflowRunsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
