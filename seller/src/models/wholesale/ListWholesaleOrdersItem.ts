import { exists } from '../../runtime.ts';
export interface ListWholesaleOrdersItem {
	paymentMethod: string;
	orderId?: string | null;
	buyerUserId?: string | null;
	buyerEmail?: string | null;
	buyerName?: string | null;
	status: string;
	funding: string;
	invoiceId?: string | null;
	shippedAt?: Date | null;
	purchaseOrderRef?: string | null;
	createdAt: Date;
	lines: number;
	totalCents: number;
}
export function ListWholesaleOrdersItemFromJSON(json: any): ListWholesaleOrdersItem {
	return ListWholesaleOrdersItemFromJSONTyped(json, false);
}
export function ListWholesaleOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleOrdersItem {
	if (json == null) return json;
	return {
		'paymentMethod': json['paymentMethod'],
		'orderId': json['orderId'] ?? undefined,
		'buyerUserId': json['buyerUserId'] ?? undefined,
		'buyerEmail': json['buyerEmail'] ?? undefined,
		'buyerName': json['buyerName'] ?? undefined,
		'status': json['status'],
		'funding': json['funding'],
		'invoiceId': json['invoiceId'] ?? undefined,
		'shippedAt': !exists(json, 'shippedAt') ? undefined : (json['shippedAt'] === null ? null : new Date(json['shippedAt'])),
		'purchaseOrderRef': json['purchaseOrderRef'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'lines': json['lines'],
		'totalCents': json['totalCents'],
	};
}
export function ListWholesaleOrdersItemToJSON(value?: ListWholesaleOrdersItem | null): any {
	if (value == null) return value;
	return {
		'paymentMethod': value.paymentMethod,
		'orderId': value.orderId,
		'buyerUserId': value.buyerUserId,
		'buyerEmail': value.buyerEmail,
		'buyerName': value.buyerName,
		'status': value.status,
		'funding': value.funding,
		'invoiceId': value.invoiceId,
		'shippedAt': value.shippedAt === undefined ? undefined : (value.shippedAt === null ? null : value.shippedAt.toISOString()),
		'purchaseOrderRef': value.purchaseOrderRef,
		'createdAt': (value.createdAt.toISOString()),
		'lines': value.lines,
		'totalCents': value.totalCents,
	};
}
