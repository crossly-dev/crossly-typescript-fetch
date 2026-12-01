export interface CreateOrderMessageResponse {
	orderId: string;
	sent: boolean;
	/** True when the managing app was asked to send it (action authority). */
	relayed?: boolean | null;
	/** The managing-app command id, on a relay. */
	commandId?: string | null;
	platformConversationId?: string | null;
}
export function CreateOrderMessageResponseFromJSON(json: any): CreateOrderMessageResponse {
	return CreateOrderMessageResponseFromJSONTyped(json, false);
}
export function CreateOrderMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderMessageResponse {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'sent': json['sent'],
		'relayed': json['relayed'] ?? undefined,
		'commandId': json['commandId'] ?? undefined,
		'platformConversationId': json['platformConversationId'] ?? undefined,
	};
}
export function CreateOrderMessageResponseToJSON(value?: CreateOrderMessageResponse | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'sent': value.sent,
		'relayed': value.relayed,
		'commandId': value.commandId,
		'platformConversationId': value.platformConversationId,
	};
}
