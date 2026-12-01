/** Counts per reason over the whole selection (blocked[] is a sample). */
export interface CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts {
	categoryNotAllowed?: number | null;
	missingFields?: number | null;
	alreadyListed?: number | null;
	noTitle?: number | null;
}
export function CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsFromJSON(json: any): CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts {
	return CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsFromJSONTyped(json, false);
}
export function CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts {
	if (json == null) return json;
	return {
		'categoryNotAllowed': json['category_not_allowed'] ?? undefined,
		'missingFields': json['missing_fields'] ?? undefined,
		'alreadyListed': json['already_listed'] ?? undefined,
		'noTitle': json['no_title'] ?? undefined,
	};
}
export function CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsToJSON(value?: CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts | null): any {
	if (value == null) return value;
	return {
		'category_not_allowed': value.categoryNotAllowed,
		'missing_fields': value.missingFields,
		'already_listed': value.alreadyListed,
		'no_title': value.noTitle,
	};
}
