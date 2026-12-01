import { GetRentalResponseDataBuyout, GetRentalResponseDataBuyoutFromJSON, GetRentalResponseDataBuyoutToJSON } from './GetRentalResponseDataBuyout.ts';
import { GetRentalResponseDataCancellation, GetRentalResponseDataCancellationFromJSON, GetRentalResponseDataCancellationToJSON } from './GetRentalResponseDataCancellation.ts';
import { GetRentalResponseDataEvents, GetRentalResponseDataEventsFromJSON, GetRentalResponseDataEventsToJSON } from './GetRentalResponseDataEvents.ts';
import { GetRentalResponseDataExtension, GetRentalResponseDataExtensionFromJSON, GetRentalResponseDataExtensionToJSON } from './GetRentalResponseDataExtension.ts';
import { GetRentalResponseDataExtensions, GetRentalResponseDataExtensionsFromJSON, GetRentalResponseDataExtensionsToJSON } from './GetRentalResponseDataExtensions.ts';
import { GetRentalResponseDataPayments, GetRentalResponseDataPaymentsFromJSON, GetRentalResponseDataPaymentsToJSON } from './GetRentalResponseDataPayments.ts';
import { GetRentalResponseDataShipping, GetRentalResponseDataShippingFromJSON, GetRentalResponseDataShippingToJSON } from './GetRentalResponseDataShipping.ts';
import { GetRentalResponseDataTimeline, GetRentalResponseDataTimelineFromJSON, GetRentalResponseDataTimelineToJSON } from './GetRentalResponseDataTimeline.ts';
import { ItemOk, ItemOkFromJSON, ItemOkToJSON } from '../common/ItemOk.ts';
export interface GetRentalResponseData {
	listingId?: string | null;
	threadId?: string | null;
	shipping: GetRentalResponseDataShipping;
	depositStatus: GetRentalResponseDataDepositStatusEnum;
	statusLabel: string;
	overdue: boolean;
	renterName?: string | null;
	timeline: Array<GetRentalResponseDataTimeline>;
	events: Array<GetRentalResponseDataEvents>;
	extensions: Array<GetRentalResponseDataExtensions>;
	extension: GetRentalResponseDataExtension;
	buyout: GetRentalResponseDataBuyout;
	inspection: Array<ItemOk>;
	checklist: Array<string>;
	returnPolicy?: string | null;
	policy?: { [key: string]: any; } | null;
	claimWindowDays: number;
	cancellation: GetRentalResponseDataCancellation;
	claimWindowEndsAt?: string | null;
	daysLeft?: number | null;
	actions: Array<string>;
	payments: GetRentalResponseDataPayments;
	shippedAt?: string | null;
	returnedAt?: string | null;
	closedAt?: string | null;
	createdAt: string;
	shipTo?: { [key: string]: any; } | null;
	platformListingId?: string | null;
	payoutTiming?: string | null;
	payoutReleasedAt?: string | null;
	orderId?: string | null;
	crosslyFeeCents?: number | null;
	id: string;
	status: string;
	slug?: string | null;
	title: string;
	imageUrl: string;
	startDate: string;
	endDate: string;
	days: number;
	rentCents: number;
	shippingCents: number;
	depositCents: number;
	outboundTracking?: string | null;
	returnTracking?: string | null;
	labelUrl?: string | null;
	claimCents: number;
	claimNote?: string | null;
	claimPhotos: Array<string>;
	claimDisputed: boolean;
	conditionPhotosOut: Array<string>;
	conditionPhotosIn: Array<string>;
	approvalDueAt?: string | null;
	depositRefundedCents: number;
	unit: number;
	fulfilment: string;
	cleaningFeeCents: number;
	damageWaiver: boolean;
	damageWaiverCents: number;
	lateFeeCents: number;
	rentRefundedCents: number;
	buyoutCents?: number | null;
	charges: { [key: string]: any; };
	conditionPhotosReturn: Array<string>;
	approvedAt?: string | null;
	deliveredAt?: string | null;
	returnShippedAt?: string | null;
	inspectedAt?: string | null;
	boughtOutAt?: string | null;
}
export enum GetRentalResponseDataDepositStatusEnum {
	Held = 'held',
	Claimed = 'claimed',
	Returned = 'returned',
	Waived = 'waived',
	ClaimOpen = 'claim_open'
}
export function GetRentalResponseDataFromJSON(json: any): GetRentalResponseData {
	return GetRentalResponseDataFromJSONTyped(json, false);
}
export function GetRentalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponseData {
	if (json == null) return json;
	return {
		'listingId': json['listingId'] ?? undefined,
		'threadId': json['threadId'] ?? undefined,
		'shipping': GetRentalResponseDataShippingFromJSON(json['shipping']),
		'depositStatus': json['depositStatus'],
		'statusLabel': json['statusLabel'],
		'overdue': json['overdue'],
		'renterName': json['renterName'] ?? undefined,
		'timeline': ((json['timeline'] as Array<any>).map(GetRentalResponseDataTimelineFromJSON)),
		'events': ((json['events'] as Array<any>).map(GetRentalResponseDataEventsFromJSON)),
		'extensions': ((json['extensions'] as Array<any>).map(GetRentalResponseDataExtensionsFromJSON)),
		'extension': GetRentalResponseDataExtensionFromJSON(json['extension']),
		'buyout': GetRentalResponseDataBuyoutFromJSON(json['buyout']),
		'inspection': ((json['inspection'] as Array<any>).map(ItemOkFromJSON)),
		'checklist': json['checklist'],
		'returnPolicy': json['returnPolicy'] ?? undefined,
		'policy': json['policy'] ?? undefined,
		'claimWindowDays': json['claimWindowDays'],
		'cancellation': GetRentalResponseDataCancellationFromJSON(json['cancellation']),
		'claimWindowEndsAt': json['claimWindowEndsAt'] ?? undefined,
		'daysLeft': json['daysLeft'] ?? undefined,
		'actions': json['actions'],
		'payments': GetRentalResponseDataPaymentsFromJSON(json['payments']),
		'shippedAt': json['shippedAt'] ?? undefined,
		'returnedAt': json['returnedAt'] ?? undefined,
		'closedAt': json['closedAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'shipTo': json['shipTo'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'payoutTiming': json['payoutTiming'] ?? undefined,
		'payoutReleasedAt': json['payoutReleasedAt'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'crosslyFeeCents': json['crosslyFeeCents'] ?? undefined,
		'id': json['id'],
		'status': json['status'],
		'slug': json['slug'] ?? undefined,
		'title': json['title'],
		'imageUrl': json['imageUrl'],
		'startDate': json['startDate'],
		'endDate': json['endDate'],
		'days': json['days'],
		'rentCents': json['rentCents'],
		'shippingCents': json['shippingCents'],
		'depositCents': json['depositCents'],
		'outboundTracking': json['outboundTracking'] ?? undefined,
		'returnTracking': json['returnTracking'] ?? undefined,
		'labelUrl': json['labelUrl'] ?? undefined,
		'claimCents': json['claimCents'],
		'claimNote': json['claimNote'] ?? undefined,
		'claimPhotos': json['claimPhotos'],
		'claimDisputed': json['claimDisputed'],
		'conditionPhotosOut': json['conditionPhotosOut'],
		'conditionPhotosIn': json['conditionPhotosIn'],
		'approvalDueAt': json['approvalDueAt'] ?? undefined,
		'depositRefundedCents': json['depositRefundedCents'],
		'unit': json['unit'],
		'fulfilment': json['fulfilment'],
		'cleaningFeeCents': json['cleaningFeeCents'],
		'damageWaiver': json['damageWaiver'],
		'damageWaiverCents': json['damageWaiverCents'],
		'lateFeeCents': json['lateFeeCents'],
		'rentRefundedCents': json['rentRefundedCents'],
		'buyoutCents': json['buyoutCents'] ?? undefined,
		'charges': json['charges'],
		'conditionPhotosReturn': json['conditionPhotosReturn'],
		'approvedAt': json['approvedAt'] ?? undefined,
		'deliveredAt': json['deliveredAt'] ?? undefined,
		'returnShippedAt': json['returnShippedAt'] ?? undefined,
		'inspectedAt': json['inspectedAt'] ?? undefined,
		'boughtOutAt': json['boughtOutAt'] ?? undefined,
	};
}
export function GetRentalResponseDataToJSON(value?: GetRentalResponseData | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'threadId': value.threadId,
		'shipping': GetRentalResponseDataShippingToJSON(value.shipping),
		'depositStatus': value.depositStatus,
		'statusLabel': value.statusLabel,
		'overdue': value.overdue,
		'renterName': value.renterName,
		'timeline': ((value.timeline as Array<any>).map(GetRentalResponseDataTimelineToJSON)),
		'events': ((value.events as Array<any>).map(GetRentalResponseDataEventsToJSON)),
		'extensions': ((value.extensions as Array<any>).map(GetRentalResponseDataExtensionsToJSON)),
		'extension': GetRentalResponseDataExtensionToJSON(value.extension),
		'buyout': GetRentalResponseDataBuyoutToJSON(value.buyout),
		'inspection': ((value.inspection as Array<any>).map(ItemOkToJSON)),
		'checklist': value.checklist,
		'returnPolicy': value.returnPolicy,
		'policy': value.policy,
		'claimWindowDays': value.claimWindowDays,
		'cancellation': GetRentalResponseDataCancellationToJSON(value.cancellation),
		'claimWindowEndsAt': value.claimWindowEndsAt,
		'daysLeft': value.daysLeft,
		'actions': value.actions,
		'payments': GetRentalResponseDataPaymentsToJSON(value.payments),
		'shippedAt': value.shippedAt,
		'returnedAt': value.returnedAt,
		'closedAt': value.closedAt,
		'createdAt': value.createdAt,
		'shipTo': value.shipTo,
		'platformListingId': value.platformListingId,
		'payoutTiming': value.payoutTiming,
		'payoutReleasedAt': value.payoutReleasedAt,
		'orderId': value.orderId,
		'crosslyFeeCents': value.crosslyFeeCents,
		'id': value.id,
		'status': value.status,
		'slug': value.slug,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'startDate': value.startDate,
		'endDate': value.endDate,
		'days': value.days,
		'rentCents': value.rentCents,
		'shippingCents': value.shippingCents,
		'depositCents': value.depositCents,
		'outboundTracking': value.outboundTracking,
		'returnTracking': value.returnTracking,
		'labelUrl': value.labelUrl,
		'claimCents': value.claimCents,
		'claimNote': value.claimNote,
		'claimPhotos': value.claimPhotos,
		'claimDisputed': value.claimDisputed,
		'conditionPhotosOut': value.conditionPhotosOut,
		'conditionPhotosIn': value.conditionPhotosIn,
		'approvalDueAt': value.approvalDueAt,
		'depositRefundedCents': value.depositRefundedCents,
		'unit': value.unit,
		'fulfilment': value.fulfilment,
		'cleaningFeeCents': value.cleaningFeeCents,
		'damageWaiver': value.damageWaiver,
		'damageWaiverCents': value.damageWaiverCents,
		'lateFeeCents': value.lateFeeCents,
		'rentRefundedCents': value.rentRefundedCents,
		'buyoutCents': value.buyoutCents,
		'charges': value.charges,
		'conditionPhotosReturn': value.conditionPhotosReturn,
		'approvedAt': value.approvedAt,
		'deliveredAt': value.deliveredAt,
		'returnShippedAt': value.returnShippedAt,
		'inspectedAt': value.inspectedAt,
		'boughtOutAt': value.boughtOutAt,
	};
}
