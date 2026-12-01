import { exists } from '../../runtime.ts';
import { ListCbxDisbursementRulesItem, ListCbxDisbursementRulesItemFromJSON, ListCbxDisbursementRulesItemToJSON } from './ListCbxDisbursementRulesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCbxDisbursementRulesResponse {
	/** The rows. */
	data: Array<ListCbxDisbursementRulesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCbxDisbursementRulesResponseFromJSON(json: any): ListCbxDisbursementRulesResponse {
	return ListCbxDisbursementRulesResponseFromJSONTyped(json, false);
}
export function ListCbxDisbursementRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxDisbursementRulesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCbxDisbursementRulesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCbxDisbursementRulesResponseToJSON(value?: ListCbxDisbursementRulesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCbxDisbursementRulesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
