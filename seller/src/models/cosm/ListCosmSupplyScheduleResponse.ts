import { exists } from '../../runtime.ts';
import { ListCosmSupplyScheduleItem, ListCosmSupplyScheduleItemFromJSON, ListCosmSupplyScheduleItemToJSON } from './ListCosmSupplyScheduleItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCosmSupplyScheduleResponse {
	/** The rows. */
	data: Array<ListCosmSupplyScheduleItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCosmSupplyScheduleResponseFromJSON(json: any): ListCosmSupplyScheduleResponse {
	return ListCosmSupplyScheduleResponseFromJSONTyped(json, false);
}
export function ListCosmSupplyScheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmSupplyScheduleResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCosmSupplyScheduleItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCosmSupplyScheduleResponseToJSON(value?: ListCosmSupplyScheduleResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCosmSupplyScheduleItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
