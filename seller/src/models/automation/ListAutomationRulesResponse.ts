import { exists } from '../../runtime.ts';
import { ListAutomationRulesItem, ListAutomationRulesItemFromJSON, ListAutomationRulesItemToJSON } from './ListAutomationRulesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListAutomationRulesResponse {
	/** The rows. */
	data: Array<ListAutomationRulesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListAutomationRulesResponseFromJSON(json: any): ListAutomationRulesResponse {
	return ListAutomationRulesResponseFromJSONTyped(json, false);
}
export function ListAutomationRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationRulesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListAutomationRulesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListAutomationRulesResponseToJSON(value?: ListAutomationRulesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListAutomationRulesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
