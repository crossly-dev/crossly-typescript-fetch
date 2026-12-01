import { exists } from '../../runtime.ts';
import { ListSourcingDemandItem, ListSourcingDemandItemFromJSON, ListSourcingDemandItemToJSON } from './ListSourcingDemandItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSourcingDemandResponse {
	/** The rows. */
	data: Array<ListSourcingDemandItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSourcingDemandResponseFromJSON(json: any): ListSourcingDemandResponse {
	return ListSourcingDemandResponseFromJSONTyped(json, false);
}
export function ListSourcingDemandResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourcingDemandResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSourcingDemandItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSourcingDemandResponseToJSON(value?: ListSourcingDemandResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSourcingDemandItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
