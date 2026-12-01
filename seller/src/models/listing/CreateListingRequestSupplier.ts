export interface CreateListingRequestSupplier {
	name: string;
	kind?: CreateListingRequestSupplierKindEnum;
	productUrl?: string | null;
	productId?: string | null;
	sku?: string | null;
	handlingTimeDays?: number | null;
	shipFromRegion?: string | null;
}
export enum CreateListingRequestSupplierKindEnum {
	Wholesale = 'wholesale',
	Retailer = 'retailer'
}
export function CreateListingRequestSupplierFromJSON(json: any): CreateListingRequestSupplier {
	return CreateListingRequestSupplierFromJSONTyped(json, false);
}
export function CreateListingRequestSupplierFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingRequestSupplier {
	if (json == null) return json;
	return {
		'name': json['name'],
		'kind': json['kind'] ?? undefined,
		'productUrl': json['productUrl'] ?? undefined,
		'productId': json['productId'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'handlingTimeDays': json['handlingTimeDays'] ?? undefined,
		'shipFromRegion': json['shipFromRegion'] ?? undefined,
	};
}
export function CreateListingRequestSupplierToJSON(value?: CreateListingRequestSupplier | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'kind': value.kind,
		'productUrl': value.productUrl,
		'productId': value.productId,
		'sku': value.sku,
		'handlingTimeDays': value.handlingTimeDays,
		'shipFromRegion': value.shipFromRegion,
	};
}
