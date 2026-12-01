import { exists } from '../../runtime.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
import { UpdateHotspotItem, UpdateHotspotItemFromJSON, UpdateHotspotItemToJSON } from './UpdateHotspotItem.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface UpdateHotspotResponse {
	/** The rows. */
	data: Array<UpdateHotspotItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function UpdateHotspotResponseFromJSON(json: any): UpdateHotspotResponse {
	return UpdateHotspotResponseFromJSONTyped(json, false);
}
export function UpdateHotspotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateHotspotResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(UpdateHotspotItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function UpdateHotspotResponseToJSON(value?: UpdateHotspotResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(UpdateHotspotItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
