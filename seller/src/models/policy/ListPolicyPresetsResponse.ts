import { exists } from '../../runtime.ts';
import { ListPolicyPresetsItem, ListPolicyPresetsItemFromJSON, ListPolicyPresetsItemToJSON } from './ListPolicyPresetsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListPolicyPresetsResponse {
	/** The rows. */
	data: Array<ListPolicyPresetsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListPolicyPresetsResponseFromJSON(json: any): ListPolicyPresetsResponse {
	return ListPolicyPresetsResponseFromJSONTyped(json, false);
}
export function ListPolicyPresetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPolicyPresetsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListPolicyPresetsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListPolicyPresetsResponseToJSON(value?: ListPolicyPresetsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListPolicyPresetsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
