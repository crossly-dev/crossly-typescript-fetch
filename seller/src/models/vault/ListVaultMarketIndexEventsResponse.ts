import { exists } from '../../runtime.ts';
import { ListVaultMarketIndexEventsItem, ListVaultMarketIndexEventsItemFromJSON, ListVaultMarketIndexEventsItemToJSON } from './ListVaultMarketIndexEventsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketIndexEventsResponse {
	/** The rows. */
	data: Array<ListVaultMarketIndexEventsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketIndexEventsResponseFromJSON(json: any): ListVaultMarketIndexEventsResponse {
	return ListVaultMarketIndexEventsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketIndexEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexEventsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketIndexEventsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketIndexEventsResponseToJSON(value?: ListVaultMarketIndexEventsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketIndexEventsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
