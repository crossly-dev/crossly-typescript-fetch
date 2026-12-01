import { exists } from '../../runtime.ts';
import { ListVaultMarketGradeToVaultItem, ListVaultMarketGradeToVaultItemFromJSON, ListVaultMarketGradeToVaultItemToJSON } from './ListVaultMarketGradeToVaultItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketGradeToVaultResponse {
	/** The rows. */
	data: Array<ListVaultMarketGradeToVaultItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketGradeToVaultResponseFromJSON(json: any): ListVaultMarketGradeToVaultResponse {
	return ListVaultMarketGradeToVaultResponseFromJSONTyped(json, false);
}
export function ListVaultMarketGradeToVaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketGradeToVaultItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketGradeToVaultResponseToJSON(value?: ListVaultMarketGradeToVaultResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketGradeToVaultItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
