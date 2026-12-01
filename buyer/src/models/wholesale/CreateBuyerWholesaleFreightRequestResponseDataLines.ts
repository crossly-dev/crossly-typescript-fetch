export interface CreateBuyerWholesaleFreightRequestResponseDataLines {
	platformListingId: string;
	title?: string | null;
	quantity: number;
}
export function CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSON(json: any): CreateBuyerWholesaleFreightRequestResponseDataLines {
	return CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleFreightRequestResponseDataLines {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'title': json['title'] ?? undefined,
		'quantity': json['quantity'],
	};
}
export function CreateBuyerWholesaleFreightRequestResponseDataLinesToJSON(value?: CreateBuyerWholesaleFreightRequestResponseDataLines | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'title': value.title,
		'quantity': value.quantity,
	};
}
