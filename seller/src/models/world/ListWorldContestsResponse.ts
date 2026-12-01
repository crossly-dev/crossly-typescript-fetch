import { exists } from '../../runtime.ts';
import { ListWorldContestsItem, ListWorldContestsItemFromJSON, ListWorldContestsItemToJSON } from './ListWorldContestsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldContestsResponse {
	/** The rows. */
	data: Array<ListWorldContestsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldContestsResponseFromJSON(json: any): ListWorldContestsResponse {
	return ListWorldContestsResponseFromJSONTyped(json, false);
}
export function ListWorldContestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldContestsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldContestsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldContestsResponseToJSON(value?: ListWorldContestsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldContestsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
