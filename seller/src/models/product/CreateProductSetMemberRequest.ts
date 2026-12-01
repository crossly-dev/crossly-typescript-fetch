export interface CreateProductSetMemberRequest {
	/** Add these as explicit 'include' picks (clears an earlier 'exclude' of the same listing). */
	add?: Array<string>;
	/** Pin these OUT even when the filters match them. */
	exclude?: Array<string>;
	/** Drop any explicit pick (include or exclude) for these — back to filters-only. */
	remove?: Array<string>;
}
export function CreateProductSetMemberRequestFromJSON(json: any): CreateProductSetMemberRequest {
	return CreateProductSetMemberRequestFromJSONTyped(json, false);
}
export function CreateProductSetMemberRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductSetMemberRequest {
	if (json == null) return json;
	return {
		'add': json['add'] ?? undefined,
		'exclude': json['exclude'] ?? undefined,
		'remove': json['remove'] ?? undefined,
	};
}
export function CreateProductSetMemberRequestToJSON(value?: CreateProductSetMemberRequest | null): any {
	if (value == null) return value;
	return {
		'add': value.add,
		'exclude': value.exclude,
		'remove': value.remove,
	};
}
