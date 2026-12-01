export interface CreatePromoRulePreviewResponseDataLines {
	platformListingId: string;
	title: string;
	quantity: number;
	unitPriceCents: number;
	discountCents: number;
}
export function CreatePromoRulePreviewResponseDataLinesFromJSON(json: any): CreatePromoRulePreviewResponseDataLines {
	return CreatePromoRulePreviewResponseDataLinesFromJSONTyped(json, false);
}
export function CreatePromoRulePreviewResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewResponseDataLines {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'title': json['title'],
		'quantity': json['quantity'],
		'unitPriceCents': json['unitPriceCents'],
		'discountCents': json['discountCents'],
	};
}
export function CreatePromoRulePreviewResponseDataLinesToJSON(value?: CreatePromoRulePreviewResponseDataLines | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'title': value.title,
		'quantity': value.quantity,
		'unitPriceCents': value.unitPriceCents,
		'discountCents': value.discountCents,
	};
}
