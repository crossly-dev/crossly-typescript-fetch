import { exists } from '../../runtime.ts';
import { ListBuyerPackOpeningsItem, ListBuyerPackOpeningsItemFromJSON, ListBuyerPackOpeningsItemToJSON } from './ListBuyerPackOpeningsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerPackOpeningsResponse {
	/** The rows. */
	data: Array<ListBuyerPackOpeningsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerPackOpeningsResponseFromJSON(json: any): ListBuyerPackOpeningsResponse {
	return ListBuyerPackOpeningsResponseFromJSONTyped(json, false);
}
export function ListBuyerPackOpeningsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPackOpeningsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerPackOpeningsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerPackOpeningsResponseToJSON(value?: ListBuyerPackOpeningsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerPackOpeningsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
