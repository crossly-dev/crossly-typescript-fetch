import { exists } from '../../runtime.ts';
import { ListVaultMarketAgentDraftsItem, ListVaultMarketAgentDraftsItemFromJSON, ListVaultMarketAgentDraftsItemToJSON } from './ListVaultMarketAgentDraftsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketAgentDraftsResponse {
	/** The rows. */
	data: Array<ListVaultMarketAgentDraftsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketAgentDraftsResponseFromJSON(json: any): ListVaultMarketAgentDraftsResponse {
	return ListVaultMarketAgentDraftsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketAgentDraftsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAgentDraftsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketAgentDraftsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketAgentDraftsResponseToJSON(value?: ListVaultMarketAgentDraftsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketAgentDraftsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
