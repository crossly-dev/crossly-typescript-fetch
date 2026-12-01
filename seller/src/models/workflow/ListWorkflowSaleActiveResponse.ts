import { exists } from '../../runtime.ts';
import { ListWorkflowSaleActiveItem, ListWorkflowSaleActiveItemFromJSON, ListWorkflowSaleActiveItemToJSON } from './ListWorkflowSaleActiveItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorkflowSaleActiveResponse {
	/** The rows. */
	data: Array<ListWorkflowSaleActiveItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorkflowSaleActiveResponseFromJSON(json: any): ListWorkflowSaleActiveResponse {
	return ListWorkflowSaleActiveResponseFromJSONTyped(json, false);
}
export function ListWorkflowSaleActiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowSaleActiveResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorkflowSaleActiveItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorkflowSaleActiveResponseToJSON(value?: ListWorkflowSaleActiveResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorkflowSaleActiveItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
