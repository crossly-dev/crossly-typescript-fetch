import { exists } from '../../runtime.ts';
import { ListBuyerHotspotsItem, ListBuyerHotspotsItemFromJSON, ListBuyerHotspotsItemToJSON } from './ListBuyerHotspotsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerHotspotsResponse {
	/** The rows. */
	data: Array<ListBuyerHotspotsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerHotspotsResponseFromJSON(json: any): ListBuyerHotspotsResponse {
	return ListBuyerHotspotsResponseFromJSONTyped(json, false);
}
export function ListBuyerHotspotsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHotspotsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerHotspotsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerHotspotsResponseToJSON(value?: ListBuyerHotspotsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerHotspotsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
