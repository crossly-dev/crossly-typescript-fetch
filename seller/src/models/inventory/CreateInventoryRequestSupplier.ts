/**
 * Where the item comes from (services/inventory-items/supplier.ts). Decides which marketplaces it may be
 * crossposted to; Crossly never orders from the supplier. null clears it.
 */
export interface CreateInventoryRequestSupplier {
	name: string;
	kind?: CreateInventoryRequestSupplierKindEnum;
	productUrl?: string | null;
	productId?: string | null;
	sku?: string | null;
	handlingTimeDays?: number | null;
	shipFromRegion?: string | null;
}
export enum CreateInventoryRequestSupplierKindEnum {
	Wholesale = 'wholesale',
	Retailer = 'retailer'
}
export function CreateInventoryRequestSupplierFromJSON(json: any): CreateInventoryRequestSupplier {
	return CreateInventoryRequestSupplierFromJSONTyped(json, false);
}
export function CreateInventoryRequestSupplierFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryRequestSupplier {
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
export function CreateInventoryRequestSupplierToJSON(value?: CreateInventoryRequestSupplier | null): any {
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
