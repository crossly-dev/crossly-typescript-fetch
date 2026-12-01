import { exists } from '../../runtime.ts';
import { ListWorldRegionsItem, ListWorldRegionsItemFromJSON, ListWorldRegionsItemToJSON } from './ListWorldRegionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldRegionsResponse {
	/** The rows. */
	data: Array<ListWorldRegionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldRegionsResponseFromJSON(json: any): ListWorldRegionsResponse {
	return ListWorldRegionsResponseFromJSONTyped(json, false);
}
export function ListWorldRegionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldRegionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldRegionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldRegionsResponseToJSON(value?: ListWorldRegionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldRegionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
