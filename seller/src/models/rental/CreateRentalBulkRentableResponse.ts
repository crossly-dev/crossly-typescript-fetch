import { exists } from '../../runtime.ts';
import { CreateRentalBulkRentableItem, CreateRentalBulkRentableItemFromJSON, CreateRentalBulkRentableItemToJSON } from './CreateRentalBulkRentableItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface CreateRentalBulkRentableResponse {
	/** The rows. */
	data: Array<CreateRentalBulkRentableItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function CreateRentalBulkRentableResponseFromJSON(json: any): CreateRentalBulkRentableResponse {
	return CreateRentalBulkRentableResponseFromJSONTyped(json, false);
}
export function CreateRentalBulkRentableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalBulkRentableResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(CreateRentalBulkRentableItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function CreateRentalBulkRentableResponseToJSON(value?: CreateRentalBulkRentableResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(CreateRentalBulkRentableItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
