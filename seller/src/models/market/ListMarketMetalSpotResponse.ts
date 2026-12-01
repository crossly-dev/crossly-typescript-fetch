import { exists } from '../../runtime.ts';
import { ListMarketMetalSpotItem, ListMarketMetalSpotItemFromJSON, ListMarketMetalSpotItemToJSON } from './ListMarketMetalSpotItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMarketMetalSpotResponse {
	/** The rows. */
	data: Array<ListMarketMetalSpotItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMarketMetalSpotResponseFromJSON(json: any): ListMarketMetalSpotResponse {
	return ListMarketMetalSpotResponseFromJSONTyped(json, false);
}
export function ListMarketMetalSpotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketMetalSpotResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMarketMetalSpotItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMarketMetalSpotResponseToJSON(value?: ListMarketMetalSpotResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMarketMetalSpotItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
