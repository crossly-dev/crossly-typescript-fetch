import { exists } from '../../runtime.ts';
import { ListFieldRulesItem, ListFieldRulesItemFromJSON, ListFieldRulesItemToJSON } from './ListFieldRulesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListFieldRulesResponse {
	/** The rows. */
	data: Array<ListFieldRulesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListFieldRulesResponseFromJSON(json: any): ListFieldRulesResponse {
	return ListFieldRulesResponseFromJSONTyped(json, false);
}
export function ListFieldRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFieldRulesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListFieldRulesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListFieldRulesResponseToJSON(value?: ListFieldRulesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListFieldRulesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
