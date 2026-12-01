import { exists } from '../../runtime.ts';
import { ListDetectedEventRulesItem, ListDetectedEventRulesItemFromJSON, ListDetectedEventRulesItemToJSON } from './ListDetectedEventRulesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListDetectedEventRulesResponse {
	/** The rows. */
	data: Array<ListDetectedEventRulesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListDetectedEventRulesResponseFromJSON(json: any): ListDetectedEventRulesResponse {
	return ListDetectedEventRulesResponseFromJSONTyped(json, false);
}
export function ListDetectedEventRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventRulesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListDetectedEventRulesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListDetectedEventRulesResponseToJSON(value?: ListDetectedEventRulesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListDetectedEventRulesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
