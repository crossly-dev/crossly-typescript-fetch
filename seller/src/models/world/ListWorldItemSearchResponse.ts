import { exists } from '../../runtime.ts';
import { ListWorldItemSearchItem, ListWorldItemSearchItemFromJSON, ListWorldItemSearchItemToJSON } from './ListWorldItemSearchItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldItemSearchResponse {
	/** The rows. */
	data: Array<ListWorldItemSearchItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldItemSearchResponseFromJSON(json: any): ListWorldItemSearchResponse {
	return ListWorldItemSearchResponseFromJSONTyped(json, false);
}
export function ListWorldItemSearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldItemSearchResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldItemSearchItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldItemSearchResponseToJSON(value?: ListWorldItemSearchResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldItemSearchItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
