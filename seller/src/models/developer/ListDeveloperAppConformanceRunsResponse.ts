import { exists } from '../../runtime.ts';
import { ListDeveloperAppConformanceRunsItem, ListDeveloperAppConformanceRunsItemFromJSON, ListDeveloperAppConformanceRunsItemToJSON } from './ListDeveloperAppConformanceRunsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListDeveloperAppConformanceRunsResponse {
	/** The rows. */
	data: Array<ListDeveloperAppConformanceRunsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListDeveloperAppConformanceRunsResponseFromJSON(json: any): ListDeveloperAppConformanceRunsResponse {
	return ListDeveloperAppConformanceRunsResponseFromJSONTyped(json, false);
}
export function ListDeveloperAppConformanceRunsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeveloperAppConformanceRunsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListDeveloperAppConformanceRunsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListDeveloperAppConformanceRunsResponseToJSON(value?: ListDeveloperAppConformanceRunsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListDeveloperAppConformanceRunsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
