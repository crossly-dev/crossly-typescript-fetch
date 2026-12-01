export interface GetBuyerRentalResponseDataShipping {
	outboundTracking?: string | null;
	returnTracking?: string | null;
	outboundLabelUrl?: string | null;
	returnLabelUrl?: string | null;
	shippedAt?: string | null;
	deliveredAt?: string | null;
	returnShippedAt?: string | null;
	returnedAt?: string | null;
}
export function GetBuyerRentalResponseDataShippingFromJSON(json: any): GetBuyerRentalResponseDataShipping {
	return GetBuyerRentalResponseDataShippingFromJSONTyped(json, false);
}
export function GetBuyerRentalResponseDataShippingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponseDataShipping {
	if (json == null) return json;
	return {
		'outboundTracking': json['outboundTracking'] ?? undefined,
		'returnTracking': json['returnTracking'] ?? undefined,
		'outboundLabelUrl': json['outboundLabelUrl'] ?? undefined,
		'returnLabelUrl': json['returnLabelUrl'] ?? undefined,
		'shippedAt': json['shippedAt'] ?? undefined,
		'deliveredAt': json['deliveredAt'] ?? undefined,
		'returnShippedAt': json['returnShippedAt'] ?? undefined,
		'returnedAt': json['returnedAt'] ?? undefined,
	};
}
export function GetBuyerRentalResponseDataShippingToJSON(value?: GetBuyerRentalResponseDataShipping | null): any {
	if (value == null) return value;
	return {
		'outboundTracking': value.outboundTracking,
		'returnTracking': value.returnTracking,
		'outboundLabelUrl': value.outboundLabelUrl,
		'returnLabelUrl': value.returnLabelUrl,
		'shippedAt': value.shippedAt,
		'deliveredAt': value.deliveredAt,
		'returnShippedAt': value.returnShippedAt,
		'returnedAt': value.returnedAt,
	};
}
