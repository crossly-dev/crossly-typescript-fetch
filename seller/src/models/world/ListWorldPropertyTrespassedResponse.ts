import { exists } from '../../runtime.ts';
import { ListWorldPropertyTrespassedItem, ListWorldPropertyTrespassedItemFromJSON, ListWorldPropertyTrespassedItemToJSON } from './ListWorldPropertyTrespassedItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldPropertyTrespassedResponse {
	/** The rows. */
	data: Array<ListWorldPropertyTrespassedItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldPropertyTrespassedResponseFromJSON(json: any): ListWorldPropertyTrespassedResponse {
	return ListWorldPropertyTrespassedResponseFromJSONTyped(json, false);
}
export function ListWorldPropertyTrespassedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPropertyTrespassedResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldPropertyTrespassedItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldPropertyTrespassedResponseToJSON(value?: ListWorldPropertyTrespassedResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldPropertyTrespassedItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
