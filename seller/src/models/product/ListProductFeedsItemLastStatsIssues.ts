export interface ListProductFeedsItemLastStatsIssues {
	missingImage?: number | null;
	missingTitle?: number | null;
	missingPrice?: number | null;
	missingDescription?: number | null;
	missingBrand?: number | null;
	missingGtin?: number | null;
	missingCategory?: number | null;
	invalidGtin?: number | null;
	missingLink?: number | null;
	invalidLink?: number | null;
	titleTooLong?: number | null;
	descriptionTooLong?: number | null;
}
export function ListProductFeedsItemLastStatsIssuesFromJSON(json: any): ListProductFeedsItemLastStatsIssues {
	return ListProductFeedsItemLastStatsIssuesFromJSONTyped(json, false);
}
export function ListProductFeedsItemLastStatsIssuesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemLastStatsIssues {
	if (json == null) return json;
	return {
		'missingImage': json['missing_image'] ?? undefined,
		'missingTitle': json['missing_title'] ?? undefined,
		'missingPrice': json['missing_price'] ?? undefined,
		'missingDescription': json['missing_description'] ?? undefined,
		'missingBrand': json['missing_brand'] ?? undefined,
		'missingGtin': json['missing_gtin'] ?? undefined,
		'missingCategory': json['missing_category'] ?? undefined,
		'invalidGtin': json['invalid_gtin'] ?? undefined,
		'missingLink': json['missing_link'] ?? undefined,
		'invalidLink': json['invalid_link'] ?? undefined,
		'titleTooLong': json['title_too_long'] ?? undefined,
		'descriptionTooLong': json['description_too_long'] ?? undefined,
	};
}
export function ListProductFeedsItemLastStatsIssuesToJSON(value?: ListProductFeedsItemLastStatsIssues | null): any {
	if (value == null) return value;
	return {
		'missing_image': value.missingImage,
		'missing_title': value.missingTitle,
		'missing_price': value.missingPrice,
		'missing_description': value.missingDescription,
		'missing_brand': value.missingBrand,
		'missing_gtin': value.missingGtin,
		'missing_category': value.missingCategory,
		'invalid_gtin': value.invalidGtin,
		'missing_link': value.missingLink,
		'invalid_link': value.invalidLink,
		'title_too_long': value.titleTooLong,
		'description_too_long': value.descriptionTooLong,
	};
}
