import { exists } from '../../runtime.ts';
import { ListWorldSpaceRequestsItem, ListWorldSpaceRequestsItemFromJSON, ListWorldSpaceRequestsItemToJSON } from './ListWorldSpaceRequestsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldSpaceRequestsResponse {
	/** The rows. */
	data: Array<ListWorldSpaceRequestsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldSpaceRequestsResponseFromJSON(json: any): ListWorldSpaceRequestsResponse {
	return ListWorldSpaceRequestsResponseFromJSONTyped(json, false);
}
export function ListWorldSpaceRequestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldSpaceRequestsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldSpaceRequestsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldSpaceRequestsResponseToJSON(value?: ListWorldSpaceRequestsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldSpaceRequestsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
