import { exists } from '../../runtime.ts';
import { ListVaultUnitListItem, ListVaultUnitListItemFromJSON, ListVaultUnitListItemToJSON } from './ListVaultUnitListItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultUnitListResponse {
	/** The rows. */
	data: Array<ListVaultUnitListItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultUnitListResponseFromJSON(json: any): ListVaultUnitListResponse {
	return ListVaultUnitListResponseFromJSONTyped(json, false);
}
export function ListVaultUnitListResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultUnitListResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultUnitListItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultUnitListResponseToJSON(value?: ListVaultUnitListResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultUnitListItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
