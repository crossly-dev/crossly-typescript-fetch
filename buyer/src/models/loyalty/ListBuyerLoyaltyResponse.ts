import { exists } from '../../runtime.ts';
import { ListBuyerLoyaltyItem, ListBuyerLoyaltyItemFromJSON, ListBuyerLoyaltyItemToJSON } from './ListBuyerLoyaltyItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerLoyaltyResponse {
	/** The rows. */
	data: Array<ListBuyerLoyaltyItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerLoyaltyResponseFromJSON(json: any): ListBuyerLoyaltyResponse {
	return ListBuyerLoyaltyResponseFromJSONTyped(json, false);
}
export function ListBuyerLoyaltyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLoyaltyResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerLoyaltyItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerLoyaltyResponseToJSON(value?: ListBuyerLoyaltyResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerLoyaltyItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
