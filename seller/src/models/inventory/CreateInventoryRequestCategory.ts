/** Deprecated and ignored: an inventory item has no category (it is a listing fact). Set it on the listing. */
export interface CreateInventoryRequestCategory {
	main?: string;
	sub?: string;
	sub2?: string;
}
export function CreateInventoryRequestCategoryFromJSON(json: any): CreateInventoryRequestCategory {
	return CreateInventoryRequestCategoryFromJSONTyped(json, false);
}
export function CreateInventoryRequestCategoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryRequestCategory {
	if (json == null) return json;
	return {
		'main': json['main'] ?? undefined,
		'sub': json['sub'] ?? undefined,
		'sub2': json['sub2'] ?? undefined,
	};
}
export function CreateInventoryRequestCategoryToJSON(value?: CreateInventoryRequestCategory | null): any {
	if (value == null) return value;
	return {
		'main': value.main,
		'sub': value.sub,
		'sub2': value.sub2,
	};
}
