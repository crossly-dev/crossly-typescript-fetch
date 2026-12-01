import { exists } from '../../runtime.ts';
import { ListWholesaleSetupStepsItem, ListWholesaleSetupStepsItemFromJSON, ListWholesaleSetupStepsItemToJSON } from './ListWholesaleSetupStepsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWholesaleSetupStepsResponse {
	/** The rows. */
	data: Array<ListWholesaleSetupStepsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWholesaleSetupStepsResponseFromJSON(json: any): ListWholesaleSetupStepsResponse {
	return ListWholesaleSetupStepsResponseFromJSONTyped(json, false);
}
export function ListWholesaleSetupStepsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleSetupStepsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWholesaleSetupStepsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWholesaleSetupStepsResponseToJSON(value?: ListWholesaleSetupStepsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWholesaleSetupStepsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
