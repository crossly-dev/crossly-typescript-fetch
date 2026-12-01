import { exists } from '../../runtime.ts';
import { ListVaultMarketPredictionCommentsItem, ListVaultMarketPredictionCommentsItemFromJSON, ListVaultMarketPredictionCommentsItemToJSON } from './ListVaultMarketPredictionCommentsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketPredictionCommentsResponse {
	/** The rows. */
	data: Array<ListVaultMarketPredictionCommentsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketPredictionCommentsResponseFromJSON(json: any): ListVaultMarketPredictionCommentsResponse {
	return ListVaultMarketPredictionCommentsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionCommentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionCommentsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionCommentsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketPredictionCommentsResponseToJSON(value?: ListVaultMarketPredictionCommentsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketPredictionCommentsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
