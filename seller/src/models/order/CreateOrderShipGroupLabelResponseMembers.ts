export interface CreateOrderShipGroupLabelResponseMembers {
	orderId: string;
	ok: boolean;
	/** The marketplace was told (else it is flagged for follow-up, as a single label's would be). */
	trackingSubmitted?: boolean | null;
	error?: string | null;
}
export function CreateOrderShipGroupLabelResponseMembersFromJSON(json: any): CreateOrderShipGroupLabelResponseMembers {
	return CreateOrderShipGroupLabelResponseMembersFromJSONTyped(json, false);
}
export function CreateOrderShipGroupLabelResponseMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderShipGroupLabelResponseMembers {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'ok': json['ok'],
		'trackingSubmitted': json['trackingSubmitted'] ?? undefined,
		'error': json['error'] ?? undefined,
	};
}
export function CreateOrderShipGroupLabelResponseMembersToJSON(value?: CreateOrderShipGroupLabelResponseMembers | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'ok': value.ok,
		'trackingSubmitted': value.trackingSubmitted,
		'error': value.error,
	};
}
