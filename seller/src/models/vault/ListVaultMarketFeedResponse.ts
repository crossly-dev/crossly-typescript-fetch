import { exists } from '../../runtime.ts';
import { ListVaultMarketFeedItem, ListVaultMarketFeedItemFromJSON, ListVaultMarketFeedItemToJSON } from './ListVaultMarketFeedItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketFeedResponse {
	/** The rows. */
	data: Array<ListVaultMarketFeedItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketFeedResponseFromJSON(json: any): ListVaultMarketFeedResponse {
	return ListVaultMarketFeedResponseFromJSONTyped(json, false);
}
export function ListVaultMarketFeedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFeedResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketFeedItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketFeedResponseToJSON(value?: ListVaultMarketFeedResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketFeedItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
