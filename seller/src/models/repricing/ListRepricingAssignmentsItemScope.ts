import { exists } from '../../runtime.ts';
import { ListRepricingAssignmentsItemScopeOneOf2Filters, ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSON, ListRepricingAssignmentsItemScopeOneOf2FiltersToJSON } from './ListRepricingAssignmentsItemScopeOneOf2Filters.ts';
export interface ListRepricingAssignmentsItemScope {
	kind: string;
	listingIds?: Array<string>;
	category?: string;
	savedViewId?: string;
	/** Stored, not sent: the view's name and its filters at save time. */
	name?: string | null;
	filters?: ListRepricingAssignmentsItemScopeOneOf2Filters | null;
}
export function ListRepricingAssignmentsItemScopeFromJSON(json: any): ListRepricingAssignmentsItemScope {
	return ListRepricingAssignmentsItemScopeFromJSONTyped(json, false);
}
export function ListRepricingAssignmentsItemScopeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepricingAssignmentsItemScope {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'listingIds': json['listingIds'] ?? undefined,
		'category': json['category'] ?? undefined,
		'savedViewId': json['savedViewId'] ?? undefined,
		'name': json['name'] ?? undefined,
		'filters': !exists(json, 'filters') ? undefined : ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSON(json['filters']),
	};
}
export function ListRepricingAssignmentsItemScopeToJSON(value?: ListRepricingAssignmentsItemScope | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'listingIds': value.listingIds,
		'category': value.category,
		'savedViewId': value.savedViewId,
		'name': value.name,
		'filters': ListRepricingAssignmentsItemScopeOneOf2FiltersToJSON(value.filters),
	};
}
