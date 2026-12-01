import { exists } from '../../runtime.ts';
import { ListWorldConventionExhibitorsItem, ListWorldConventionExhibitorsItemFromJSON, ListWorldConventionExhibitorsItemToJSON } from './ListWorldConventionExhibitorsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldConventionExhibitorsResponse {
	/** The rows. */
	data: Array<ListWorldConventionExhibitorsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldConventionExhibitorsResponseFromJSON(json: any): ListWorldConventionExhibitorsResponse {
	return ListWorldConventionExhibitorsResponseFromJSONTyped(json, false);
}
export function ListWorldConventionExhibitorsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldConventionExhibitorsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldConventionExhibitorsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldConventionExhibitorsResponseToJSON(value?: ListWorldConventionExhibitorsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldConventionExhibitorsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
