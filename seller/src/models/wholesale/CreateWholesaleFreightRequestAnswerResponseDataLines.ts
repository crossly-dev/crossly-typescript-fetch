export interface CreateWholesaleFreightRequestAnswerResponseDataLines {
	platformListingId: string;
	title?: string | null;
	quantity: number;
}
export function CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSON(json: any): CreateWholesaleFreightRequestAnswerResponseDataLines {
	return CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSONTyped(json, false);
}
export function CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleFreightRequestAnswerResponseDataLines {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'title': json['title'] ?? undefined,
		'quantity': json['quantity'],
	};
}
export function CreateWholesaleFreightRequestAnswerResponseDataLinesToJSON(value?: CreateWholesaleFreightRequestAnswerResponseDataLines | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'title': value.title,
		'quantity': value.quantity,
	};
}
