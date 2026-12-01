import { exists } from '../../runtime.ts';
import { ListBuyerGiftSentItem, ListBuyerGiftSentItemFromJSON, ListBuyerGiftSentItemToJSON } from './ListBuyerGiftSentItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerGiftSentResponse {
	/** The rows. */
	data: Array<ListBuyerGiftSentItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerGiftSentResponseFromJSON(json: any): ListBuyerGiftSentResponse {
	return ListBuyerGiftSentResponseFromJSONTyped(json, false);
}
export function ListBuyerGiftSentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftSentResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerGiftSentItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerGiftSentResponseToJSON(value?: ListBuyerGiftSentResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerGiftSentItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
