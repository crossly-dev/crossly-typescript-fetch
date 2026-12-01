import { exists } from '../../runtime.ts';
import { ListWalletDefaultsItem, ListWalletDefaultsItemFromJSON, ListWalletDefaultsItemToJSON } from '../wallet/ListWalletDefaultsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface WalletResponse {
	/** The rows. */
	data: Array<ListWalletDefaultsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function WalletResponseFromJSON(json: any): WalletResponse {
	return WalletResponseFromJSONTyped(json, false);
}
export function WalletResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WalletResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWalletDefaultsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function WalletResponseToJSON(value?: WalletResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWalletDefaultsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
