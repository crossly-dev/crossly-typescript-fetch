import { exists } from '../../runtime.ts';
import { ListCosmAuctionItem, ListCosmAuctionItemFromJSON, ListCosmAuctionItemToJSON } from './ListCosmAuctionItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCosmAuctionResponse {
	/** The rows. */
	data: Array<ListCosmAuctionItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCosmAuctionResponseFromJSON(json: any): ListCosmAuctionResponse {
	return ListCosmAuctionResponseFromJSONTyped(json, false);
}
export function ListCosmAuctionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmAuctionResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCosmAuctionItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCosmAuctionResponseToJSON(value?: ListCosmAuctionResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCosmAuctionItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
