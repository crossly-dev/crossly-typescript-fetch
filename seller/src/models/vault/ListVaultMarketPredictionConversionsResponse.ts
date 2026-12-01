import { exists } from '../../runtime.ts';
import { ListVaultMarketPredictionConversionsItem, ListVaultMarketPredictionConversionsItemFromJSON, ListVaultMarketPredictionConversionsItemToJSON } from './ListVaultMarketPredictionConversionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketPredictionConversionsResponse {
	/** The rows. */
	data: Array<ListVaultMarketPredictionConversionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketPredictionConversionsResponseFromJSON(json: any): ListVaultMarketPredictionConversionsResponse {
	return ListVaultMarketPredictionConversionsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionConversionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionConversionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionConversionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketPredictionConversionsResponseToJSON(value?: ListVaultMarketPredictionConversionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketPredictionConversionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
