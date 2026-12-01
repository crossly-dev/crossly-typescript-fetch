import { exists } from '../../runtime.ts';
import { ListVariationGroupsItem, ListVariationGroupsItemFromJSON, ListVariationGroupsItemToJSON } from './ListVariationGroupsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVariationGroupsResponse {
	/** The rows. */
	data: Array<ListVariationGroupsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVariationGroupsResponseFromJSON(json: any): ListVariationGroupsResponse {
	return ListVariationGroupsResponseFromJSONTyped(json, false);
}
export function ListVariationGroupsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVariationGroupsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVariationGroupsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVariationGroupsResponseToJSON(value?: ListVariationGroupsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVariationGroupsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
