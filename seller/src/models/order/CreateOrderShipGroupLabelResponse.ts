import { CreateOrderShipGroupLabelResponseMembers, CreateOrderShipGroupLabelResponseMembersFromJSON, CreateOrderShipGroupLabelResponseMembersToJSON } from './CreateOrderShipGroupLabelResponseMembers.ts';
import { CreateOrderShipGroupLabelResponseRefunds, CreateOrderShipGroupLabelResponseRefundsFromJSON, CreateOrderShipGroupLabelResponseRefundsToJSON } from './CreateOrderShipGroupLabelResponseRefunds.ts';
export interface CreateOrderShipGroupLabelResponse {
	key: string;
	leadOrderId: string;
	trackingNumber?: string | null;
	labelUrl?: string | null;
	carrier?: string | null;
	service?: string | null;
	members: Array<CreateOrderShipGroupLabelResponseMembers>;
	/** refundShipping: each Crossly buyer's refund (dollars), or why it did not go through. */
	refunds: Array<CreateOrderShipGroupLabelResponseRefunds>;
}
export function CreateOrderShipGroupLabelResponseFromJSON(json: any): CreateOrderShipGroupLabelResponse {
	return CreateOrderShipGroupLabelResponseFromJSONTyped(json, false);
}
export function CreateOrderShipGroupLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderShipGroupLabelResponse {
	if (json == null) return json;
	return {
		'key': json['key'],
		'leadOrderId': json['leadOrderId'],
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'labelUrl': json['labelUrl'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'service': json['service'] ?? undefined,
		'members': ((json['members'] as Array<any>).map(CreateOrderShipGroupLabelResponseMembersFromJSON)),
		'refunds': ((json['refunds'] as Array<any>).map(CreateOrderShipGroupLabelResponseRefundsFromJSON)),
	};
}
export function CreateOrderShipGroupLabelResponseToJSON(value?: CreateOrderShipGroupLabelResponse | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'leadOrderId': value.leadOrderId,
		'trackingNumber': value.trackingNumber,
		'labelUrl': value.labelUrl,
		'carrier': value.carrier,
		'service': value.service,
		'members': ((value.members as Array<any>).map(CreateOrderShipGroupLabelResponseMembersToJSON)),
		'refunds': ((value.refunds as Array<any>).map(CreateOrderShipGroupLabelResponseRefundsToJSON)),
	};
}
