import { exists } from '../../runtime.ts';
import { ListWorldExperienceAuditItem, ListWorldExperienceAuditItemFromJSON, ListWorldExperienceAuditItemToJSON } from './ListWorldExperienceAuditItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceAuditResponse {
	/** The rows. */
	data: Array<ListWorldExperienceAuditItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceAuditResponseFromJSON(json: any): ListWorldExperienceAuditResponse {
	return ListWorldExperienceAuditResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceAuditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceAuditResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceAuditItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceAuditResponseToJSON(value?: ListWorldExperienceAuditResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceAuditItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
