export interface CreateMagicScanResponseMatchReferenceCatalog {
	skuId: string;
	variantId?: string | null;
	name: string;
}
export function CreateMagicScanResponseMatchReferenceCatalogFromJSON(json: any): CreateMagicScanResponseMatchReferenceCatalog {
	return CreateMagicScanResponseMatchReferenceCatalogFromJSONTyped(json, false);
}
export function CreateMagicScanResponseMatchReferenceCatalogFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponseMatchReferenceCatalog {
	if (json == null) return json;
	return {
		'skuId': json['skuId'],
		'variantId': json['variantId'] ?? undefined,
		'name': json['name'],
	};
}
export function CreateMagicScanResponseMatchReferenceCatalogToJSON(value?: CreateMagicScanResponseMatchReferenceCatalog | null): any {
	if (value == null) return value;
	return {
		'skuId': value.skuId,
		'variantId': value.variantId,
		'name': value.name,
	};
}
