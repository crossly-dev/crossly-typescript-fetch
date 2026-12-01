import { exists } from '../../runtime.ts';
import { ListBuyerListingQuickQuestionsItem, ListBuyerListingQuickQuestionsItemFromJSON, ListBuyerListingQuickQuestionsItemToJSON } from './ListBuyerListingQuickQuestionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerListingQuickQuestionsResponse {
	/** The rows. */
	data: Array<ListBuyerListingQuickQuestionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerListingQuickQuestionsResponseFromJSON(json: any): ListBuyerListingQuickQuestionsResponse {
	return ListBuyerListingQuickQuestionsResponseFromJSONTyped(json, false);
}
export function ListBuyerListingQuickQuestionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerListingQuickQuestionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerListingQuickQuestionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerListingQuickQuestionsResponseToJSON(value?: ListBuyerListingQuickQuestionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerListingQuickQuestionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
