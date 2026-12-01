import { exists } from '../../runtime.ts';
import { ListVaultMarketAlertLogItem, ListVaultMarketAlertLogItemFromJSON, ListVaultMarketAlertLogItemToJSON } from './ListVaultMarketAlertLogItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketAlertLogResponse {
	/** The rows. */
	data: Array<ListVaultMarketAlertLogItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketAlertLogResponseFromJSON(json: any): ListVaultMarketAlertLogResponse {
	return ListVaultMarketAlertLogResponseFromJSONTyped(json, false);
}
export function ListVaultMarketAlertLogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAlertLogResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketAlertLogItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketAlertLogResponseToJSON(value?: ListVaultMarketAlertLogResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketAlertLogItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
