import { exists } from '../../runtime.ts';
import { ListSourcingDemandMineItem, ListSourcingDemandMineItemFromJSON, ListSourcingDemandMineItemToJSON } from './ListSourcingDemandMineItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSourcingDemandMineResponse {
	/** The rows. */
	data: Array<ListSourcingDemandMineItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSourcingDemandMineResponseFromJSON(json: any): ListSourcingDemandMineResponse {
	return ListSourcingDemandMineResponseFromJSONTyped(json, false);
}
export function ListSourcingDemandMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourcingDemandMineResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSourcingDemandMineItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSourcingDemandMineResponseToJSON(value?: ListSourcingDemandMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSourcingDemandMineItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
