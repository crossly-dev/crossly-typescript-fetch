export interface ListInventoryItemSupplier {
	/** e.g. "walmart", "amazon", "acme-wholesale". */
	name: string;
	/** retailer (sells to consumers) or wholesale (distributor/manufacturer). Undeclared reads as retailer. */
	kind?: ListInventoryItemSupplierKindEnum;
	productUrl?: string | null;
	productId?: string | null;
	sku?: string | null;
	/** Business days from order to the supplier shipping it. */
	handlingTimeDays?: number | null;
	/** Where the supplier ships from: ISO 3166 country, optionally with a region ("US", "US-CA", "CN"). */
	shipFromRegion?: string | null;
}
export enum ListInventoryItemSupplierKindEnum {
	Wholesale = 'wholesale',
	Retailer = 'retailer'
}
export function ListInventoryItemSupplierFromJSON(json: any): ListInventoryItemSupplier {
	return ListInventoryItemSupplierFromJSONTyped(json, false);
}
export function ListInventoryItemSupplierFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryItemSupplier {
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
export function ListInventoryItemSupplierToJSON(value?: ListInventoryItemSupplier | null): any {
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
