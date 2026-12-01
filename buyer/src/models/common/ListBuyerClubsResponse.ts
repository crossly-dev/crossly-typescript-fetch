import { exists } from '../../runtime.ts';
import { ListBuyerClubsItem, ListBuyerClubsItemFromJSON, ListBuyerClubsItemToJSON } from './ListBuyerClubsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerClubsResponse {
	/** The rows. */
	data: Array<ListBuyerClubsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerClubsResponseFromJSON(json: any): ListBuyerClubsResponse {
	return ListBuyerClubsResponseFromJSONTyped(json, false);
}
export function ListBuyerClubsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerClubsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerClubsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerClubsResponseToJSON(value?: ListBuyerClubsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerClubsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
