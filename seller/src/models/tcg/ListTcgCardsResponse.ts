import { exists } from '../../runtime.ts';
import { ListTcgCardsItem, ListTcgCardsItemFromJSON, ListTcgCardsItemToJSON } from './ListTcgCardsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListTcgCardsResponse {
	/** The rows. */
	data: Array<ListTcgCardsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListTcgCardsResponseFromJSON(json: any): ListTcgCardsResponse {
	return ListTcgCardsResponseFromJSONTyped(json, false);
}
export function ListTcgCardsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCardsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListTcgCardsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListTcgCardsResponseToJSON(value?: ListTcgCardsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListTcgCardsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
