import { exists } from '../../runtime.ts';
import { ListVaultMarketShareSeryTapeItem, ListVaultMarketShareSeryTapeItemFromJSON, ListVaultMarketShareSeryTapeItemToJSON } from './ListVaultMarketShareSeryTapeItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketShareSeryTapeResponse {
	/** The rows. */
	data: Array<ListVaultMarketShareSeryTapeItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketShareSeryTapeResponseFromJSON(json: any): ListVaultMarketShareSeryTapeResponse {
	return ListVaultMarketShareSeryTapeResponseFromJSONTyped(json, false);
}
export function ListVaultMarketShareSeryTapeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeryTapeResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketShareSeryTapeItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketShareSeryTapeResponseToJSON(value?: ListVaultMarketShareSeryTapeResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketShareSeryTapeItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
