export interface CreateOrderShipGroupLabelRequest {
	/** A rate from POST /orders/:leadOrderId/rates, quoted for the combined parcel. */
	rateId: string;
	labelSize?: CreateOrderShipGroupLabelRequestLabelSizeEnum;
	/** The lead the rate was quoted on: refused (409 ship_group_lead_changed) when the group's lead moved since. */
	leadOrderId?: string;
	/** Refund Crossly buyers the shipping the combined label did not use. Off unless the seller asks. */
	refundShipping?: boolean;
}
export enum CreateOrderShipGroupLabelRequestLabelSizeEnum {
	_4x6 = '4x6',
	Letter = 'letter'
}
export function CreateOrderShipGroupLabelRequestFromJSON(json: any): CreateOrderShipGroupLabelRequest {
	return CreateOrderShipGroupLabelRequestFromJSONTyped(json, false);
}
export function CreateOrderShipGroupLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderShipGroupLabelRequest {
	if (json == null) return json;
	return {
		'rateId': json['rateId'],
		'labelSize': json['labelSize'] ?? undefined,
		'leadOrderId': json['leadOrderId'] ?? undefined,
		'refundShipping': json['refundShipping'] ?? undefined,
	};
}
export function CreateOrderShipGroupLabelRequestToJSON(value?: CreateOrderShipGroupLabelRequest | null): any {
	if (value == null) return value;
	return {
		'rateId': value.rateId,
		'labelSize': value.labelSize,
		'leadOrderId': value.leadOrderId,
		'refundShipping': value.refundShipping,
	};
}
