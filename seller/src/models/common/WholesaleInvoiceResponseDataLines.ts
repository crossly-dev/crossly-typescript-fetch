export interface WholesaleInvoiceResponseDataLines {
	title?: string | null;
	quantity: number;
	unitPriceCents?: number | null;
	platformListingId?: string | null;
}
export function WholesaleInvoiceResponseDataLinesFromJSON(json: any): WholesaleInvoiceResponseDataLines {
	return WholesaleInvoiceResponseDataLinesFromJSONTyped(json, false);
}
export function WholesaleInvoiceResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleInvoiceResponseDataLines {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'quantity': json['quantity'],
		'unitPriceCents': json['unitPriceCents'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
	};
}
export function WholesaleInvoiceResponseDataLinesToJSON(value?: WholesaleInvoiceResponseDataLines | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'quantity': value.quantity,
		'unitPriceCents': value.unitPriceCents,
		'platformListingId': value.platformListingId,
	};
}
