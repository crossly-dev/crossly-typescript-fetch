export interface GetOrderShippingProtectionResponseCustomsItems {
	description: string;
	quantity: number;
	/** Per unit, in the declaration's currency (USD). */
	valueCents: number;
	originCountry: string;
	/** Per unit; omitted = the parcel weight split across the lines. */
	weightOz?: number | null;
	hsCode?: string | null;
}
export function GetOrderShippingProtectionResponseCustomsItemsFromJSON(json: any): GetOrderShippingProtectionResponseCustomsItems {
	return GetOrderShippingProtectionResponseCustomsItemsFromJSONTyped(json, false);
}
export function GetOrderShippingProtectionResponseCustomsItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShippingProtectionResponseCustomsItems {
	if (json == null) return json;
	return {
		'description': json['description'],
		'quantity': json['quantity'],
		'valueCents': json['valueCents'],
		'originCountry': json['originCountry'],
		'weightOz': json['weightOz'] ?? undefined,
		'hsCode': json['hsCode'] ?? undefined,
	};
}
export function GetOrderShippingProtectionResponseCustomsItemsToJSON(value?: GetOrderShippingProtectionResponseCustomsItems | null): any {
	if (value == null) return value;
	return {
		'description': value.description,
		'quantity': value.quantity,
		'valueCents': value.valueCents,
		'originCountry': value.originCountry,
		'weightOz': value.weightOz,
		'hsCode': value.hsCode,
	};
}
