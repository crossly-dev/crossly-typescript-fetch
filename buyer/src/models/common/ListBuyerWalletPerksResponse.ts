import { exists } from '../../runtime.ts';
import { ListBuyerWalletPerksItem, ListBuyerWalletPerksItemFromJSON, ListBuyerWalletPerksItemToJSON } from './ListBuyerWalletPerksItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerWalletPerksResponse {
	/** The rows. */
	data: Array<ListBuyerWalletPerksItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerWalletPerksResponseFromJSON(json: any): ListBuyerWalletPerksResponse {
	return ListBuyerWalletPerksResponseFromJSONTyped(json, false);
}
export function ListBuyerWalletPerksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWalletPerksResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerWalletPerksItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerWalletPerksResponseToJSON(value?: ListBuyerWalletPerksResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerWalletPerksItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
