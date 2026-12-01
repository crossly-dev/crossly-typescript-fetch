import { exists } from '../../runtime.ts';
import { CreateOrderEventRequestEventsTracking, CreateOrderEventRequestEventsTrackingFromJSON, CreateOrderEventRequestEventsTrackingToJSON } from './CreateOrderEventRequestEventsTracking.ts';
export interface CreateOrderEventRequestEvents {
	type: CreateOrderEventRequestEventsTypeEnum;
	eventId: string;
	platform: string;
	platformOrderId: string;
	occurredAt?: string;
	tracking?: CreateOrderEventRequestEventsTracking;
	platformRefundId?: string;
	amount?: number;
	reason?: string;
}
export enum CreateOrderEventRequestEventsTypeEnum {
	Shipped = 'order.shipped',
	Delivered = 'order.delivered',
	Cancelled = 'order.cancelled',
	Refunded = 'order.refunded'
}
export function CreateOrderEventRequestEventsFromJSON(json: any): CreateOrderEventRequestEvents {
	return CreateOrderEventRequestEventsFromJSONTyped(json, false);
}
export function CreateOrderEventRequestEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderEventRequestEvents {
	if (json == null) return json;
	return {
		'type': json['type'],
		'eventId': json['eventId'],
		'platform': json['platform'],
		'platformOrderId': json['platformOrderId'],
		'occurredAt': json['occurredAt'] ?? undefined,
		'tracking': !exists(json, 'tracking') ? undefined : CreateOrderEventRequestEventsTrackingFromJSON(json['tracking']),
		'platformRefundId': json['platformRefundId'] ?? undefined,
		'amount': json['amount'] ?? undefined,
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateOrderEventRequestEventsToJSON(value?: CreateOrderEventRequestEvents | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'eventId': value.eventId,
		'platform': value.platform,
		'platformOrderId': value.platformOrderId,
		'occurredAt': value.occurredAt,
		'tracking': CreateOrderEventRequestEventsTrackingToJSON(value.tracking),
		'platformRefundId': value.platformRefundId,
		'amount': value.amount,
		'reason': value.reason,
	};
}
