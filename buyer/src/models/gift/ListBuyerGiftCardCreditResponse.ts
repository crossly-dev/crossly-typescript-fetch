import { exists } from '../../runtime.ts';
import { ListBuyerGiftCardCreditItem, ListBuyerGiftCardCreditItemFromJSON, ListBuyerGiftCardCreditItemToJSON } from './ListBuyerGiftCardCreditItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerGiftCardCreditResponse {
	/** The rows. */
	data: Array<ListBuyerGiftCardCreditItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerGiftCardCreditResponseFromJSON(json: any): ListBuyerGiftCardCreditResponse {
	return ListBuyerGiftCardCreditResponseFromJSONTyped(json, false);
}
export function ListBuyerGiftCardCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftCardCreditResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerGiftCardCreditItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerGiftCardCreditResponseToJSON(value?: ListBuyerGiftCardCreditResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerGiftCardCreditItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
