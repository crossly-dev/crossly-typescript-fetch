import { exists } from '../../runtime.ts';
import { ListMobilePushTokensItem, ListMobilePushTokensItemFromJSON, ListMobilePushTokensItemToJSON } from './ListMobilePushTokensItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMobilePushTokensResponse {
	/** The rows. */
	data: Array<ListMobilePushTokensItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMobilePushTokensResponseFromJSON(json: any): ListMobilePushTokensResponse {
	return ListMobilePushTokensResponseFromJSONTyped(json, false);
}
export function ListMobilePushTokensResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMobilePushTokensResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMobilePushTokensItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMobilePushTokensResponseToJSON(value?: ListMobilePushTokensResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMobilePushTokensItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
