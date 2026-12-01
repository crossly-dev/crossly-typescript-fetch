export interface CreateAutomaticDiscountPreviewRequestCart {
	platformListingId: string;
	quantity: number;
	unitPriceCents?: number;
}
export function CreateAutomaticDiscountPreviewRequestCartFromJSON(json: any): CreateAutomaticDiscountPreviewRequestCart {
	return CreateAutomaticDiscountPreviewRequestCartFromJSONTyped(json, false);
}
export function CreateAutomaticDiscountPreviewRequestCartFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewRequestCart {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'quantity': json['quantity'],
		'unitPriceCents': json['unitPriceCents'] ?? undefined,
	};
}
export function CreateAutomaticDiscountPreviewRequestCartToJSON(value?: CreateAutomaticDiscountPreviewRequestCart | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'quantity': value.quantity,
		'unitPriceCents': value.unitPriceCents,
	};
}
