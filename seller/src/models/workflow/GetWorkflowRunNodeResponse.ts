import { exists } from '../../runtime.ts';
import { GetWorkflowRunNodeItem, GetWorkflowRunNodeItemFromJSON, GetWorkflowRunNodeItemToJSON } from './GetWorkflowRunNodeItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface GetWorkflowRunNodeResponse {
	/** The rows. */
	data: Array<GetWorkflowRunNodeItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function GetWorkflowRunNodeResponseFromJSON(json: any): GetWorkflowRunNodeResponse {
	return GetWorkflowRunNodeResponseFromJSONTyped(json, false);
}
export function GetWorkflowRunNodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunNodeResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(GetWorkflowRunNodeItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function GetWorkflowRunNodeResponseToJSON(value?: GetWorkflowRunNodeResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(GetWorkflowRunNodeItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
