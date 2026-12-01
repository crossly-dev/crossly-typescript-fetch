import { exists } from '../../runtime.ts';
import { ListVaultMarketShareSubscriptionsItem, ListVaultMarketShareSubscriptionsItemFromJSON, ListVaultMarketShareSubscriptionsItemToJSON } from './ListVaultMarketShareSubscriptionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketShareSubscriptionsResponse {
	/** The rows. */
	data: Array<ListVaultMarketShareSubscriptionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketShareSubscriptionsResponseFromJSON(json: any): ListVaultMarketShareSubscriptionsResponse {
	return ListVaultMarketShareSubscriptionsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketShareSubscriptionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSubscriptionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketShareSubscriptionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketShareSubscriptionsResponseToJSON(value?: ListVaultMarketShareSubscriptionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketShareSubscriptionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
