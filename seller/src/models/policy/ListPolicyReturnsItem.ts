import { exists } from '../../runtime.ts';
export interface ListPolicyReturnsItem {
	orderId?: string | null;
	id: string;
	createdAt: Date;
	status: string;
	carrier?: string | null;
	shippedAt?: Date | null;
	refundedAt?: Date | null;
	note?: string | null;
	sellerUserId: string;
	receivedAt?: Date | null;
	buyerUserId: string;
	reason: string;
	labelUrl?: string | null;
	refundStripeId?: string | null;
	purchaseId: string;
	feeCents: number;
	trackingCode?: string | null;
	fit?: string | null;
	refundCents: number;
	prepaidLabel: boolean;
	refundStoreCreditCents?: number | null;
}
export function ListPolicyReturnsItemFromJSON(json: any): ListPolicyReturnsItem {
	return ListPolicyReturnsItemFromJSONTyped(json, false);
}
export function ListPolicyReturnsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPolicyReturnsItem {
	if (json == null) return json;
	return {
		'orderId': json['orderId'] ?? undefined,
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'status': json['status'],
		'carrier': json['carrier'] ?? undefined,
		'shippedAt': !exists(json, 'shippedAt') ? undefined : (json['shippedAt'] === null ? null : new Date(json['shippedAt'])),
		'refundedAt': !exists(json, 'refundedAt') ? undefined : (json['refundedAt'] === null ? null : new Date(json['refundedAt'])),
		'note': json['note'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'receivedAt': !exists(json, 'receivedAt') ? undefined : (json['receivedAt'] === null ? null : new Date(json['receivedAt'])),
		'buyerUserId': json['buyerUserId'],
		'reason': json['reason'],
		'labelUrl': json['labelUrl'] ?? undefined,
		'refundStripeId': json['refundStripeId'] ?? undefined,
		'purchaseId': json['purchaseId'],
		'feeCents': json['feeCents'],
		'trackingCode': json['trackingCode'] ?? undefined,
		'fit': json['fit'] ?? undefined,
		'refundCents': json['refundCents'],
		'prepaidLabel': json['prepaidLabel'],
		'refundStoreCreditCents': json['refundStoreCreditCents'] ?? undefined,
	};
}
export function ListPolicyReturnsItemToJSON(value?: ListPolicyReturnsItem | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'status': value.status,
		'carrier': value.carrier,
		'shippedAt': value.shippedAt === undefined ? undefined : (value.shippedAt === null ? null : value.shippedAt.toISOString()),
		'refundedAt': value.refundedAt === undefined ? undefined : (value.refundedAt === null ? null : value.refundedAt.toISOString()),
		'note': value.note,
		'sellerUserId': value.sellerUserId,
		'receivedAt': value.receivedAt === undefined ? undefined : (value.receivedAt === null ? null : value.receivedAt.toISOString()),
		'buyerUserId': value.buyerUserId,
		'reason': value.reason,
		'labelUrl': value.labelUrl,
		'refundStripeId': value.refundStripeId,
		'purchaseId': value.purchaseId,
		'feeCents': value.feeCents,
		'trackingCode': value.trackingCode,
		'fit': value.fit,
		'refundCents': value.refundCents,
		'prepaidLabel': value.prepaidLabel,
		'refundStoreCreditCents': value.refundStoreCreditCents,
	};
}
