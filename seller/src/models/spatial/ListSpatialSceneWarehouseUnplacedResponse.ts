import { exists } from '../../runtime.ts';
import { ListSpatialSceneWarehouseUnplacedItem, ListSpatialSceneWarehouseUnplacedItemFromJSON, ListSpatialSceneWarehouseUnplacedItemToJSON } from './ListSpatialSceneWarehouseUnplacedItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSpatialSceneWarehouseUnplacedResponse {
	/** The rows. */
	data: Array<ListSpatialSceneWarehouseUnplacedItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSpatialSceneWarehouseUnplacedResponseFromJSON(json: any): ListSpatialSceneWarehouseUnplacedResponse {
	return ListSpatialSceneWarehouseUnplacedResponseFromJSONTyped(json, false);
}
export function ListSpatialSceneWarehouseUnplacedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSceneWarehouseUnplacedResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSpatialSceneWarehouseUnplacedItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSpatialSceneWarehouseUnplacedResponseToJSON(value?: ListSpatialSceneWarehouseUnplacedResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSpatialSceneWarehouseUnplacedItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
