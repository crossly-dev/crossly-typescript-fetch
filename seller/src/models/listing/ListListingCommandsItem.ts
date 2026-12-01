export interface ListListingCommandsItem {
	id: string;
	type: ListListingCommandsItemTypeEnum;
	state: ListListingCommandsItemStateEnum;
	listingId: string;
	platform: string;
	externalId: string;
	/** Order commands: the Crossly order and the marketplace's order id. Null on listing commands. */
	orderId?: string | null;
	platformOrderId?: string | null;
	/**
	 * delist: { reason }; update: { changes }; relist: { price?, quantity? }
	 * submit_tracking: { trackingNumber, carrier, previousTrackingNumber? }
	 * remove_tracking: { trackingNumber, carrier }
	 * cancel_order: { reason? }
	 * refund_order: { refundId, amount, full, reason? }   (amount in major units)
	 * message_buyer: { body, subject?, buyerUsername?, conversationId?, messageId? }
	 */
	payload: { [key: string]: any; };
	reason?: string | null;
	createdAt: string;
	ackedAt?: string | null;
	completedAt?: string | null;
	expiresAt: string;
}
export enum ListListingCommandsItemTypeEnum {
	Relist = 'relist',
	Delist = 'delist',
	Update = 'update',
	SubmitTracking = 'submit_tracking',
	RemoveTracking = 'remove_tracking',
	CancelOrder = 'cancel_order',
	RefundOrder = 'refund_order',
	MessageBuyer = 'message_buyer'
}/**
*/
export enum ListListingCommandsItemStateEnum {
	Expired = 'expired',
	Pending = 'pending',
	Completed = 'completed',
	Cancelled = 'cancelled',
	Failed = 'failed',
	Acked = 'acked'
}
export function ListListingCommandsItemFromJSON(json: any): ListListingCommandsItem {
	return ListListingCommandsItemFromJSONTyped(json, false);
}
export function ListListingCommandsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingCommandsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'type': json['type'],
		'state': json['state'],
		'listingId': json['listingId'],
		'platform': json['platform'],
		'externalId': json['externalId'],
		'orderId': json['orderId'] ?? undefined,
		'platformOrderId': json['platformOrderId'] ?? undefined,
		'payload': json['payload'],
		'reason': json['reason'] ?? undefined,
		'createdAt': json['createdAt'],
		'ackedAt': json['ackedAt'] ?? undefined,
		'completedAt': json['completedAt'] ?? undefined,
		'expiresAt': json['expiresAt'],
	};
}
export function ListListingCommandsItemToJSON(value?: ListListingCommandsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'type': value.type,
		'state': value.state,
		'listingId': value.listingId,
		'platform': value.platform,
		'externalId': value.externalId,
		'orderId': value.orderId,
		'platformOrderId': value.platformOrderId,
		'payload': value.payload,
		'reason': value.reason,
		'createdAt': value.createdAt,
		'ackedAt': value.ackedAt,
		'completedAt': value.completedAt,
		'expiresAt': value.expiresAt,
	};
}
