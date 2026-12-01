import { exists } from '../../runtime.ts';
import { ListVaultMarketOptionComboRfqItem, ListVaultMarketOptionComboRfqItemFromJSON, ListVaultMarketOptionComboRfqItemToJSON } from './ListVaultMarketOptionComboRfqItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketOptionComboRfqResponse {
	/** The rows. */
	data: Array<ListVaultMarketOptionComboRfqItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketOptionComboRfqResponseFromJSON(json: any): ListVaultMarketOptionComboRfqResponse {
	return ListVaultMarketOptionComboRfqResponseFromJSONTyped(json, false);
}
export function ListVaultMarketOptionComboRfqResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionComboRfqResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionComboRfqItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketOptionComboRfqResponseToJSON(value?: ListVaultMarketOptionComboRfqResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketOptionComboRfqItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
