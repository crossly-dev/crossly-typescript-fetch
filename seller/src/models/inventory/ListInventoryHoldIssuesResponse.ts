import { exists } from '../../runtime.ts';
import { ListInventoryHoldIssuesItem, ListInventoryHoldIssuesItemFromJSON, ListInventoryHoldIssuesItemToJSON } from './ListInventoryHoldIssuesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListInventoryHoldIssuesResponse {
	/** The rows. */
	data: Array<ListInventoryHoldIssuesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListInventoryHoldIssuesResponseFromJSON(json: any): ListInventoryHoldIssuesResponse {
	return ListInventoryHoldIssuesResponseFromJSONTyped(json, false);
}
export function ListInventoryHoldIssuesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryHoldIssuesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListInventoryHoldIssuesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListInventoryHoldIssuesResponseToJSON(value?: ListInventoryHoldIssuesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListInventoryHoldIssuesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
