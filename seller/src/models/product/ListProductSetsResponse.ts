import { exists } from '../../runtime.ts';
import { ListProductSetsItem, ListProductSetsItemFromJSON, ListProductSetsItemToJSON } from './ListProductSetsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListProductSetsResponse {
	/** The rows. */
	data: Array<ListProductSetsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListProductSetsResponseFromJSON(json: any): ListProductSetsResponse {
	return ListProductSetsResponseFromJSONTyped(json, false);
}
export function ListProductSetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductSetsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListProductSetsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListProductSetsResponseToJSON(value?: ListProductSetsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListProductSetsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
