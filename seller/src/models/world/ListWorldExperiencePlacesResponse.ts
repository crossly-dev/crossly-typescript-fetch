import { exists } from '../../runtime.ts';
import { ListWorldExperiencePlacesItem, ListWorldExperiencePlacesItemFromJSON, ListWorldExperiencePlacesItemToJSON } from './ListWorldExperiencePlacesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperiencePlacesResponse {
	/** The rows. */
	data: Array<ListWorldExperiencePlacesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperiencePlacesResponseFromJSON(json: any): ListWorldExperiencePlacesResponse {
	return ListWorldExperiencePlacesResponseFromJSONTyped(json, false);
}
export function ListWorldExperiencePlacesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperiencePlacesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperiencePlacesResponseToJSON(value?: ListWorldExperiencePlacesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperiencePlacesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
