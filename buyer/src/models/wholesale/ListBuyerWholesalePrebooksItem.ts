import { exists } from '../../runtime.ts';
export interface ListBuyerWholesalePrebooksItem {
	dropName: string;
	sellerUserId: string;
	sellerName?: string | null;
	shipBy?: string | null;
	id: string;
	dropId: string;
	buyerUserId: string;
	buyerName?: string | null;
	buyerEmail?: string | null;
	platformListingId?: string | null;
	title?: string | null;
	quantity: number;
	depositCents: number;
	balanceCents: number;
	status: ListBuyerWholesalePrebooksItemStatusEnum;
	invoiceId?: string | null;
	invoiceNumber?: string | null;
	balanceDueAt?: Date | null;
	createdAt: Date;
}
export enum ListBuyerWholesalePrebooksItemStatusEnum {
	Cancelled = 'cancelled',
	Failed = 'failed',
	Paid = 'paid',
	AwaitingRelease = 'awaiting_release',
	Invoiced = 'invoiced'
}
export function ListBuyerWholesalePrebooksItemFromJSON(json: any): ListBuyerWholesalePrebooksItem {
	return ListBuyerWholesalePrebooksItemFromJSONTyped(json, false);
}
export function ListBuyerWholesalePrebooksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWholesalePrebooksItem {
	if (json == null) return json;
	return {
		'dropName': json['dropName'],
		'sellerUserId': json['sellerUserId'],
		'sellerName': json['sellerName'] ?? undefined,
		'shipBy': json['shipBy'] ?? undefined,
		'id': json['id'],
		'dropId': json['dropId'],
		'buyerUserId': json['buyerUserId'],
		'buyerName': json['buyerName'] ?? undefined,
		'buyerEmail': json['buyerEmail'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'quantity': json['quantity'],
		'depositCents': json['depositCents'],
		'balanceCents': json['balanceCents'],
		'status': json['status'],
		'invoiceId': json['invoiceId'] ?? undefined,
		'invoiceNumber': json['invoiceNumber'] ?? undefined,
		'balanceDueAt': !exists(json, 'balanceDueAt') ? undefined : (json['balanceDueAt'] === null ? null : new Date(json['balanceDueAt'])),
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListBuyerWholesalePrebooksItemToJSON(value?: ListBuyerWholesalePrebooksItem | null): any {
	if (value == null) return value;
	return {
		'dropName': value.dropName,
		'sellerUserId': value.sellerUserId,
		'sellerName': value.sellerName,
		'shipBy': value.shipBy,
		'id': value.id,
		'dropId': value.dropId,
		'buyerUserId': value.buyerUserId,
		'buyerName': value.buyerName,
		'buyerEmail': value.buyerEmail,
		'platformListingId': value.platformListingId,
		'title': value.title,
		'quantity': value.quantity,
		'depositCents': value.depositCents,
		'balanceCents': value.balanceCents,
		'status': value.status,
		'invoiceId': value.invoiceId,
		'invoiceNumber': value.invoiceNumber,
		'balanceDueAt': value.balanceDueAt === undefined ? undefined : (value.balanceDueAt === null ? null : value.balanceDueAt.toISOString()),
		'createdAt': (value.createdAt.toISOString()),
	};
}
