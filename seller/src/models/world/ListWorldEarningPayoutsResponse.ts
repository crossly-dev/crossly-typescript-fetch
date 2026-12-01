import { exists } from '../../runtime.ts';
import { ListWorldEarningPayoutsItem, ListWorldEarningPayoutsItemFromJSON, ListWorldEarningPayoutsItemToJSON } from './ListWorldEarningPayoutsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldEarningPayoutsResponse {
	/** The rows. */
	data: Array<ListWorldEarningPayoutsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldEarningPayoutsResponseFromJSON(json: any): ListWorldEarningPayoutsResponse {
	return ListWorldEarningPayoutsResponseFromJSONTyped(json, false);
}
export function ListWorldEarningPayoutsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldEarningPayoutsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldEarningPayoutsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldEarningPayoutsResponseToJSON(value?: ListWorldEarningPayoutsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldEarningPayoutsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
