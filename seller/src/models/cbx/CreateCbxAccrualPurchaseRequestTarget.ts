export interface CreateCbxAccrualPurchaseRequestTarget {
	category?: string;
	sku?: string;
	collection?: string;
}
export function CreateCbxAccrualPurchaseRequestTargetFromJSON(json: any): CreateCbxAccrualPurchaseRequestTarget {
	return CreateCbxAccrualPurchaseRequestTargetFromJSONTyped(json, false);
}
export function CreateCbxAccrualPurchaseRequestTargetFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualPurchaseRequestTarget {
	if (json == null) return json;
	return {
		'category': json['category'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'collection': json['collection'] ?? undefined,
	};
}
export function CreateCbxAccrualPurchaseRequestTargetToJSON(value?: CreateCbxAccrualPurchaseRequestTarget | null): any {
	if (value == null) return value;
	return {
		'category': value.category,
		'sku': value.sku,
		'collection': value.collection,
	};
}
