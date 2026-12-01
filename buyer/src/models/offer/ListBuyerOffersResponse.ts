import { exists } from '../../runtime.ts';
import { ListBuyerOffersItem, ListBuyerOffersItemFromJSON, ListBuyerOffersItemToJSON } from './ListBuyerOffersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerOffersResponse {
	/** The rows. */
	data: Array<ListBuyerOffersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerOffersResponseFromJSON(json: any): ListBuyerOffersResponse {
	return ListBuyerOffersResponseFromJSONTyped(json, false);
}
export function ListBuyerOffersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerOffersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerOffersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerOffersResponseToJSON(value?: ListBuyerOffersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerOffersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
