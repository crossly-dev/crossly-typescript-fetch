import { exists } from '../../runtime.ts';
import { ListWorldExperiencePlaytestersItem, ListWorldExperiencePlaytestersItemFromJSON, ListWorldExperiencePlaytestersItemToJSON } from './ListWorldExperiencePlaytestersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperiencePlaytestersResponse {
	/** The rows. */
	data: Array<ListWorldExperiencePlaytestersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperiencePlaytestersResponseFromJSON(json: any): ListWorldExperiencePlaytestersResponse {
	return ListWorldExperiencePlaytestersResponseFromJSONTyped(json, false);
}
export function ListWorldExperiencePlaytestersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlaytestersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperiencePlaytestersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperiencePlaytestersResponseToJSON(value?: ListWorldExperiencePlaytestersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperiencePlaytestersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
