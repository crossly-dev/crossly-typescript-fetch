import { exists } from '../../runtime.ts';
import { ListHomeMineBuildersItem, ListHomeMineBuildersItemFromJSON, ListHomeMineBuildersItemToJSON } from './ListHomeMineBuildersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListHomeMineBuildersResponse {
	/** The rows. */
	data: Array<ListHomeMineBuildersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListHomeMineBuildersResponseFromJSON(json: any): ListHomeMineBuildersResponse {
	return ListHomeMineBuildersResponseFromJSONTyped(json, false);
}
export function ListHomeMineBuildersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHomeMineBuildersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListHomeMineBuildersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListHomeMineBuildersResponseToJSON(value?: ListHomeMineBuildersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListHomeMineBuildersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
