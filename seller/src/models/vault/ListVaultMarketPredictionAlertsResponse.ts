import { exists } from '../../runtime.ts';
import { ListVaultMarketPredictionAlertsItem, ListVaultMarketPredictionAlertsItemFromJSON, ListVaultMarketPredictionAlertsItemToJSON } from './ListVaultMarketPredictionAlertsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketPredictionAlertsResponse {
	/** The rows. */
	data: Array<ListVaultMarketPredictionAlertsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketPredictionAlertsResponseFromJSON(json: any): ListVaultMarketPredictionAlertsResponse {
	return ListVaultMarketPredictionAlertsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionAlertsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionAlertsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionAlertsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketPredictionAlertsResponseToJSON(value?: ListVaultMarketPredictionAlertsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketPredictionAlertsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
