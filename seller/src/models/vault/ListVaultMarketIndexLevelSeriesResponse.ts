import { exists } from '../../runtime.ts';
import { ListVaultMarketIndexLevelSeriesItem, ListVaultMarketIndexLevelSeriesItemFromJSON, ListVaultMarketIndexLevelSeriesItemToJSON } from './ListVaultMarketIndexLevelSeriesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketIndexLevelSeriesResponse {
	/** The rows. */
	data: Array<ListVaultMarketIndexLevelSeriesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketIndexLevelSeriesResponseFromJSON(json: any): ListVaultMarketIndexLevelSeriesResponse {
	return ListVaultMarketIndexLevelSeriesResponseFromJSONTyped(json, false);
}
export function ListVaultMarketIndexLevelSeriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexLevelSeriesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketIndexLevelSeriesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketIndexLevelSeriesResponseToJSON(value?: ListVaultMarketIndexLevelSeriesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketIndexLevelSeriesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
