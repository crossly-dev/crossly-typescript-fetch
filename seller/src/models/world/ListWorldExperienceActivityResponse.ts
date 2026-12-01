import { exists } from '../../runtime.ts';
import { ListWorldExperienceActivityItem, ListWorldExperienceActivityItemFromJSON, ListWorldExperienceActivityItemToJSON } from './ListWorldExperienceActivityItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceActivityResponse {
	/** The rows. */
	data: Array<ListWorldExperienceActivityItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceActivityResponseFromJSON(json: any): ListWorldExperienceActivityResponse {
	return ListWorldExperienceActivityResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceActivityResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceActivityItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceActivityResponseToJSON(value?: ListWorldExperienceActivityResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceActivityItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
