import { exists } from '../../runtime.ts';
import { ListProfileSourcesItem, ListProfileSourcesItemFromJSON, ListProfileSourcesItemToJSON } from './ListProfileSourcesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListProfileSourcesResponse {
	/** The rows. */
	data: Array<ListProfileSourcesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListProfileSourcesResponseFromJSON(json: any): ListProfileSourcesResponse {
	return ListProfileSourcesResponseFromJSONTyped(json, false);
}
export function ListProfileSourcesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileSourcesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListProfileSourcesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListProfileSourcesResponseToJSON(value?: ListProfileSourcesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListProfileSourcesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
