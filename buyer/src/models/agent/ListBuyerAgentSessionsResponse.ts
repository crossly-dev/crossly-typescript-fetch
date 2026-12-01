import { exists } from '../../runtime.ts';
import { ListBuyerAgentSessionsItem, ListBuyerAgentSessionsItemFromJSON, ListBuyerAgentSessionsItemToJSON } from './ListBuyerAgentSessionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerAgentSessionsResponse {
	/** The rows. */
	data: Array<ListBuyerAgentSessionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerAgentSessionsResponseFromJSON(json: any): ListBuyerAgentSessionsResponse {
	return ListBuyerAgentSessionsResponseFromJSONTyped(json, false);
}
export function ListBuyerAgentSessionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerAgentSessionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerAgentSessionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerAgentSessionsResponseToJSON(value?: ListBuyerAgentSessionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerAgentSessionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
