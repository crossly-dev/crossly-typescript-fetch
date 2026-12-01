import { exists } from '../../runtime.ts';
import { ListWorldExperienceReceiptsItem, ListWorldExperienceReceiptsItemFromJSON, ListWorldExperienceReceiptsItemToJSON } from './ListWorldExperienceReceiptsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceReceiptsResponse {
	/** The rows. */
	data: Array<ListWorldExperienceReceiptsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceReceiptsResponseFromJSON(json: any): ListWorldExperienceReceiptsResponse {
	return ListWorldExperienceReceiptsResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceReceiptsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceReceiptsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceReceiptsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceReceiptsResponseToJSON(value?: ListWorldExperienceReceiptsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceReceiptsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
