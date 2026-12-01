import { exists } from '../../runtime.ts';
import { ListBuyerFollowingSellersItem, ListBuyerFollowingSellersItemFromJSON, ListBuyerFollowingSellersItemToJSON } from './ListBuyerFollowingSellersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerFollowingSellersResponse {
	/** The rows. */
	data: Array<ListBuyerFollowingSellersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerFollowingSellersResponseFromJSON(json: any): ListBuyerFollowingSellersResponse {
	return ListBuyerFollowingSellersResponseFromJSONTyped(json, false);
}
export function ListBuyerFollowingSellersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerFollowingSellersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerFollowingSellersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerFollowingSellersResponseToJSON(value?: ListBuyerFollowingSellersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerFollowingSellersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
