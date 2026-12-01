import { exists } from '../../runtime.ts';
import { ListWorldPropertyPlotsItem, ListWorldPropertyPlotsItemFromJSON, ListWorldPropertyPlotsItemToJSON } from './ListWorldPropertyPlotsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldPropertyPlotsResponse {
	/** The rows. */
	data: Array<ListWorldPropertyPlotsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldPropertyPlotsResponseFromJSON(json: any): ListWorldPropertyPlotsResponse {
	return ListWorldPropertyPlotsResponseFromJSONTyped(json, false);
}
export function ListWorldPropertyPlotsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPropertyPlotsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldPropertyPlotsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldPropertyPlotsResponseToJSON(value?: ListWorldPropertyPlotsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldPropertyPlotsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
