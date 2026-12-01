import { exists } from '../../runtime.ts';
import { ListVaultMarketPredictionForecastsItem, ListVaultMarketPredictionForecastsItemFromJSON, ListVaultMarketPredictionForecastsItemToJSON } from './ListVaultMarketPredictionForecastsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketPredictionForecastsResponse {
	/** The rows. */
	data: Array<ListVaultMarketPredictionForecastsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketPredictionForecastsResponseFromJSON(json: any): ListVaultMarketPredictionForecastsResponse {
	return ListVaultMarketPredictionForecastsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionForecastsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionForecastsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionForecastsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketPredictionForecastsResponseToJSON(value?: ListVaultMarketPredictionForecastsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketPredictionForecastsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
