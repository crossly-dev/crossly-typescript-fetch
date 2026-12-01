import { exists } from '../../runtime.ts';
import { ListOrderRefundsItemLineItems, ListOrderRefundsItemLineItemsFromJSON, ListOrderRefundsItemLineItemsToJSON } from './ListOrderRefundsItemLineItems.ts';
export interface CreateOrderRefundByIdResponse {
	totalRefunded: number;
	remaining?: number | null;
	replayed: boolean;
	id: string;
	orderId: string;
	amount: number;
	full: boolean;
	reason?: string | null;
	lineItems?: Array<ListOrderRefundsItemLineItems> | null;
	status: string;
	platform: string;
	platformRefundId?: string | null;
	error?: string | null;
	source: string;
	createdAt: Date;
	completedAt?: Date | null;
}
export function CreateOrderRefundByIdResponseFromJSON(json: any): CreateOrderRefundByIdResponse {
	return CreateOrderRefundByIdResponseFromJSONTyped(json, false);
}
export function CreateOrderRefundByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRefundByIdResponse {
	if (json == null) return json;
	return {
		'totalRefunded': json['totalRefunded'],
		'remaining': json['remaining'] ?? undefined,
		'replayed': json['replayed'],
		'id': json['id'],
		'orderId': json['orderId'],
		'amount': json['amount'],
		'full': json['full'],
		'reason': json['reason'] ?? undefined,
		'lineItems': !exists(json, 'lineItems') ? undefined : (json['lineItems'] === null ? null : (json['lineItems'] as Array<any>).map(ListOrderRefundsItemLineItemsFromJSON)),
		'status': json['status'],
		'platform': json['platform'],
		'platformRefundId': json['platformRefundId'] ?? undefined,
		'error': json['error'] ?? undefined,
		'source': json['source'],
		'createdAt': (new Date(json['createdAt'])),
		'completedAt': !exists(json, 'completedAt') ? undefined : (json['completedAt'] === null ? null : new Date(json['completedAt'])),
	};
}
export function CreateOrderRefundByIdResponseToJSON(value?: CreateOrderRefundByIdResponse | null): any {
	if (value == null) return value;
	return {
		'totalRefunded': value.totalRefunded,
		'remaining': value.remaining,
		'replayed': value.replayed,
		'id': value.id,
		'orderId': value.orderId,
		'amount': value.amount,
		'full': value.full,
		'reason': value.reason,
		'lineItems': value.lineItems === undefined ? undefined : (value.lineItems === null ? null : (value.lineItems as Array<any>).map(ListOrderRefundsItemLineItemsToJSON)),
		'status': value.status,
		'platform': value.platform,
		'platformRefundId': value.platformRefundId,
		'error': value.error,
		'source': value.source,
		'createdAt': (value.createdAt.toISOString()),
		'completedAt': value.completedAt === undefined ? undefined : (value.completedAt === null ? null : value.completedAt.toISOString()),
	};
}
