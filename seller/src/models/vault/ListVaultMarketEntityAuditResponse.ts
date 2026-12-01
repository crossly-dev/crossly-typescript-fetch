import { exists } from '../../runtime.ts';
import { ListVaultMarketEntityAuditItem, ListVaultMarketEntityAuditItemFromJSON, ListVaultMarketEntityAuditItemToJSON } from './ListVaultMarketEntityAuditItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketEntityAuditResponse {
	/** The rows. */
	data: Array<ListVaultMarketEntityAuditItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketEntityAuditResponseFromJSON(json: any): ListVaultMarketEntityAuditResponse {
	return ListVaultMarketEntityAuditResponseFromJSONTyped(json, false);
}
export function ListVaultMarketEntityAuditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketEntityAuditResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketEntityAuditItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketEntityAuditResponseToJSON(value?: ListVaultMarketEntityAuditResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketEntityAuditItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
