export interface GetBuyerPurchaseDeliveryResponseData {
	pickupPoint?: { [key: string]: any; } | null;
	trackingNumber?: string | null;
	carrier?: string | null;
	consolidation?: { [key: string]: any; } | null;
}
export function GetBuyerPurchaseDeliveryResponseDataFromJSON(json: any): GetBuyerPurchaseDeliveryResponseData {
	return GetBuyerPurchaseDeliveryResponseDataFromJSONTyped(json, false);
}
export function GetBuyerPurchaseDeliveryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseDeliveryResponseData {
	if (json == null) return json;
	return {
		'pickupPoint': json['pickupPoint'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'consolidation': json['consolidation'] ?? undefined,
	};
}
export function GetBuyerPurchaseDeliveryResponseDataToJSON(value?: GetBuyerPurchaseDeliveryResponseData | null): any {
	if (value == null) return value;
	return {
		'pickupPoint': value.pickupPoint,
		'trackingNumber': value.trackingNumber,
		'carrier': value.carrier,
		'consolidation': value.consolidation,
	};
}
