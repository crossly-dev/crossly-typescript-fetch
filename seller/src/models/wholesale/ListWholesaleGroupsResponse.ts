import { exists } from '../../runtime.ts';
import { ListWholesaleGroupsItem, ListWholesaleGroupsItemFromJSON, ListWholesaleGroupsItemToJSON } from './ListWholesaleGroupsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWholesaleGroupsResponse {
	/** The rows. */
	data: Array<ListWholesaleGroupsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWholesaleGroupsResponseFromJSON(json: any): ListWholesaleGroupsResponse {
	return ListWholesaleGroupsResponseFromJSONTyped(json, false);
}
export function ListWholesaleGroupsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleGroupsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWholesaleGroupsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWholesaleGroupsResponseToJSON(value?: ListWholesaleGroupsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWholesaleGroupsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
