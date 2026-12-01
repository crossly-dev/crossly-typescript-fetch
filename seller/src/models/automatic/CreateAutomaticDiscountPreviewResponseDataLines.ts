export interface CreateAutomaticDiscountPreviewResponseDataLines {
	platformListingId: string;
	title: string;
	quantity: number;
	unitPriceCents: number;
	percentBps: number;
	rule?: string | null;
	discountCents: number;
}
export function CreateAutomaticDiscountPreviewResponseDataLinesFromJSON(json: any): CreateAutomaticDiscountPreviewResponseDataLines {
	return CreateAutomaticDiscountPreviewResponseDataLinesFromJSONTyped(json, false);
}
export function CreateAutomaticDiscountPreviewResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewResponseDataLines {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'title': json['title'],
		'quantity': json['quantity'],
		'unitPriceCents': json['unitPriceCents'],
		'percentBps': json['percentBps'],
		'rule': json['rule'] ?? undefined,
		'discountCents': json['discountCents'],
	};
}
export function CreateAutomaticDiscountPreviewResponseDataLinesToJSON(value?: CreateAutomaticDiscountPreviewResponseDataLines | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'title': value.title,
		'quantity': value.quantity,
		'unitPriceCents': value.unitPriceCents,
		'percentBps': value.percentBps,
		'rule': value.rule,
		'discountCents': value.discountCents,
	};
}
