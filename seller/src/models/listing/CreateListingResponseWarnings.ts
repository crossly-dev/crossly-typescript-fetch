export interface CreateListingResponseWarnings {
	/** `description_truncated`: the HTML description ends mid-tag or unbalanced (lib/description-view.ts). */
	code: CreateListingResponseWarningsCodeEnum;
	aspect?: string | null;
	field?: string | null;
	message: string;
}
export enum CreateListingResponseWarningsCodeEnum {
	ItemSpecificsInvalid = 'item_specifics_invalid',
	AspectCardinality = 'aspect_cardinality',
	AspectRequiredMissing = 'aspect_required_missing',
	AspectUnknown = 'aspect_unknown',
	AspectValueTooLong = 'aspect_value_too_long',
	EbayFieldIgnored = 'ebay_field_ignored',
	EbayFieldMapped = 'ebay_field_mapped',
	DescriptionTruncated = 'description_truncated'
}
export function CreateListingResponseWarningsFromJSON(json: any): CreateListingResponseWarnings {
	return CreateListingResponseWarningsFromJSONTyped(json, false);
}
export function CreateListingResponseWarningsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingResponseWarnings {
	if (json == null) return json;
	return {
		'code': json['code'],
		'aspect': json['aspect'] ?? undefined,
		'field': json['field'] ?? undefined,
		'message': json['message'],
	};
}
export function CreateListingResponseWarningsToJSON(value?: CreateListingResponseWarnings | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'aspect': value.aspect,
		'field': value.field,
		'message': value.message,
	};
}
