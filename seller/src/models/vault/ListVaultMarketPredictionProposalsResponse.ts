import { exists } from '../../runtime.ts';
import { ListVaultMarketPredictionProposalsItem, ListVaultMarketPredictionProposalsItemFromJSON, ListVaultMarketPredictionProposalsItemToJSON } from './ListVaultMarketPredictionProposalsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketPredictionProposalsResponse {
	/** The rows. */
	data: Array<ListVaultMarketPredictionProposalsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketPredictionProposalsResponseFromJSON(json: any): ListVaultMarketPredictionProposalsResponse {
	return ListVaultMarketPredictionProposalsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionProposalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionProposalsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionProposalsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketPredictionProposalsResponseToJSON(value?: ListVaultMarketPredictionProposalsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketPredictionProposalsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
