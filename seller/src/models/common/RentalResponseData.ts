import { exists, mapValues } from '../../runtime.ts';
import {
  ItemOk,
  ItemOkFromJSON,
  ItemOkFromJSONTyped,
  ItemOkToJSON,
} from './ItemOk.ts';

export interface RentalResponseData {
  id: string;
  createdAt: Date;
  status: string;
  storefrontId?: string | null;
  days: number;
  platformListingId: string;
  shippedAt?: Date | null;
  deliveredAt?: Date | null;
  cancelledAt?: Date | null;
  orderId?: string | null;
  shippingCents: number;
  sellerUserId: string;
  approvedAt?: Date | null;
  closedAt?: Date | null;
  inspectedAt?: Date | null;
  returnLabelUrl?: string | null;
  stripePaymentIntentId?: string | null;
  payoutAccountId?: string | null;
  crosslyFeeCents: number;
  terms: { [key: string]: any; };
  depositCents: number;
  outboundLabelUrl?: string | null;
  claimedAt?: Date | null;
  fulfilment: string;
  shipTo: { [key: string]: any; };
  renterUserId: string;
  startDate: string;
  endDate: string;
  rentCents: number;
  shipFrom?: { [key: string]: any; } | null;
  outboundTracking?: string | null;
  returnTracking?: string | null;
  returnedAt?: Date | null;
  claimCents: number;
  claimNote?: string | null;
  claimPhotos: Array<string>;
  claimDisputed: boolean;
  depositRefundedCents: number;
  approvalDueAt?: Date | null;
  conditionPhotosOut: Array<string>;
  conditionPhotosIn: Array<string>;
  unitIndex: number;
  charges: { [key: string]: any; };
  damageWaiver: boolean;
  cleaningFeeCents: number;
  damageWaiverCents: number;
  lateFeeCents: number;
  rentRefundedCents: number;
  payoutTiming: string;
  payoutReleasedAt?: Date | null;
  returnShippedAt?: Date | null;
  conditionPhotosReturn: Array<string>;
  inspection: Array<ItemOk>;
  boughtOutAt?: Date | null;
  buyoutCents?: number | null;
  notReturnedAt?: Date | null;
}

export function RentalResponseDataFromJSON(json: any): RentalResponseData {
  return RentalResponseDataFromJSONTyped(json, false);
}

export function RentalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): RentalResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'days': json['days'],
    'platformListingId': json['platformListingId'],
    'shippedAt': !exists(json, 'shippedAt') ? undefined : (json['shippedAt'] === null ? null : new Date(json['shippedAt'])),
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : (json['deliveredAt'] === null ? null : new Date(json['deliveredAt'])),
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : (json['cancelledAt'] === null ? null : new Date(json['cancelledAt'])),
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'shippingCents': json['shippingCents'],
    'sellerUserId': json['sellerUserId'],
    'approvedAt': !exists(json, 'approvedAt') ? undefined : (json['approvedAt'] === null ? null : new Date(json['approvedAt'])),
    'closedAt': !exists(json, 'closedAt') ? undefined : (json['closedAt'] === null ? null : new Date(json['closedAt'])),
    'inspectedAt': !exists(json, 'inspectedAt') ? undefined : (json['inspectedAt'] === null ? null : new Date(json['inspectedAt'])),
    'returnLabelUrl': !exists(json, 'returnLabelUrl') ? undefined : json['returnLabelUrl'],
    'stripePaymentIntentId': !exists(json, 'stripePaymentIntentId') ? undefined : json['stripePaymentIntentId'],
    'payoutAccountId': !exists(json, 'payoutAccountId') ? undefined : json['payoutAccountId'],
    'crosslyFeeCents': json['crosslyFeeCents'],
    'terms': json['terms'],
    'depositCents': json['depositCents'],
    'outboundLabelUrl': !exists(json, 'outboundLabelUrl') ? undefined : json['outboundLabelUrl'],
    'claimedAt': !exists(json, 'claimedAt') ? undefined : (json['claimedAt'] === null ? null : new Date(json['claimedAt'])),
    'fulfilment': json['fulfilment'],
    'shipTo': json['shipTo'],
    'renterUserId': json['renterUserId'],
    'startDate': json['startDate'],
    'endDate': json['endDate'],
    'rentCents': json['rentCents'],
    'shipFrom': !exists(json, 'shipFrom') ? undefined : json['shipFrom'],
    'outboundTracking': !exists(json, 'outboundTracking') ? undefined : json['outboundTracking'],
    'returnTracking': !exists(json, 'returnTracking') ? undefined : json['returnTracking'],
    'returnedAt': !exists(json, 'returnedAt') ? undefined : (json['returnedAt'] === null ? null : new Date(json['returnedAt'])),
    'claimCents': json['claimCents'],
    'claimNote': !exists(json, 'claimNote') ? undefined : json['claimNote'],
    'claimPhotos': json['claimPhotos'],
    'claimDisputed': json['claimDisputed'],
    'depositRefundedCents': json['depositRefundedCents'],
    'approvalDueAt': !exists(json, 'approvalDueAt') ? undefined : (json['approvalDueAt'] === null ? null : new Date(json['approvalDueAt'])),
    'conditionPhotosOut': json['conditionPhotosOut'],
    'conditionPhotosIn': json['conditionPhotosIn'],
    'unitIndex': json['unitIndex'],
    'charges': json['charges'],
    'damageWaiver': json['damageWaiver'],
    'cleaningFeeCents': json['cleaningFeeCents'],
    'damageWaiverCents': json['damageWaiverCents'],
    'lateFeeCents': json['lateFeeCents'],
    'rentRefundedCents': json['rentRefundedCents'],
    'payoutTiming': json['payoutTiming'],
    'payoutReleasedAt': !exists(json, 'payoutReleasedAt') ? undefined : (json['payoutReleasedAt'] === null ? null : new Date(json['payoutReleasedAt'])),
    'returnShippedAt': !exists(json, 'returnShippedAt') ? undefined : (json['returnShippedAt'] === null ? null : new Date(json['returnShippedAt'])),
    'conditionPhotosReturn': json['conditionPhotosReturn'],
    'inspection': ((json['inspection'] as Array<any>).map(ItemOkFromJSON)),
    'boughtOutAt': !exists(json, 'boughtOutAt') ? undefined : (json['boughtOutAt'] === null ? null : new Date(json['boughtOutAt'])),
    'buyoutCents': !exists(json, 'buyoutCents') ? undefined : json['buyoutCents'],
    'notReturnedAt': !exists(json, 'notReturnedAt') ? undefined : (json['notReturnedAt'] === null ? null : new Date(json['notReturnedAt'])),
  };
}

export function RentalResponseDataToJSON(value?: RentalResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'status': value.status,
    'storefrontId': value.storefrontId,
    'days': value.days,
    'platformListingId': value.platformListingId,
    'shippedAt': value.shippedAt === undefined ? undefined : (value.shippedAt === null ? null : value.shippedAt.toISOString()),
    'deliveredAt': value.deliveredAt === undefined ? undefined : (value.deliveredAt === null ? null : value.deliveredAt.toISOString()),
    'cancelledAt': value.cancelledAt === undefined ? undefined : (value.cancelledAt === null ? null : value.cancelledAt.toISOString()),
    'orderId': value.orderId,
    'shippingCents': value.shippingCents,
    'sellerUserId': value.sellerUserId,
    'approvedAt': value.approvedAt === undefined ? undefined : (value.approvedAt === null ? null : value.approvedAt.toISOString()),
    'closedAt': value.closedAt === undefined ? undefined : (value.closedAt === null ? null : value.closedAt.toISOString()),
    'inspectedAt': value.inspectedAt === undefined ? undefined : (value.inspectedAt === null ? null : value.inspectedAt.toISOString()),
    'returnLabelUrl': value.returnLabelUrl,
    'stripePaymentIntentId': value.stripePaymentIntentId,
    'payoutAccountId': value.payoutAccountId,
    'crosslyFeeCents': value.crosslyFeeCents,
    'terms': value.terms,
    'depositCents': value.depositCents,
    'outboundLabelUrl': value.outboundLabelUrl,
    'claimedAt': value.claimedAt === undefined ? undefined : (value.claimedAt === null ? null : value.claimedAt.toISOString()),
    'fulfilment': value.fulfilment,
    'shipTo': value.shipTo,
    'renterUserId': value.renterUserId,
    'startDate': value.startDate,
    'endDate': value.endDate,
    'rentCents': value.rentCents,
    'shipFrom': value.shipFrom,
    'outboundTracking': value.outboundTracking,
    'returnTracking': value.returnTracking,
    'returnedAt': value.returnedAt === undefined ? undefined : (value.returnedAt === null ? null : value.returnedAt.toISOString()),
    'claimCents': value.claimCents,
    'claimNote': value.claimNote,
    'claimPhotos': value.claimPhotos,
    'claimDisputed': value.claimDisputed,
    'depositRefundedCents': value.depositRefundedCents,
    'approvalDueAt': value.approvalDueAt === undefined ? undefined : (value.approvalDueAt === null ? null : value.approvalDueAt.toISOString()),
    'conditionPhotosOut': value.conditionPhotosOut,
    'conditionPhotosIn': value.conditionPhotosIn,
    'unitIndex': value.unitIndex,
    'charges': value.charges,
    'damageWaiver': value.damageWaiver,
    'cleaningFeeCents': value.cleaningFeeCents,
    'damageWaiverCents': value.damageWaiverCents,
    'lateFeeCents': value.lateFeeCents,
    'rentRefundedCents': value.rentRefundedCents,
    'payoutTiming': value.payoutTiming,
    'payoutReleasedAt': value.payoutReleasedAt === undefined ? undefined : (value.payoutReleasedAt === null ? null : value.payoutReleasedAt.toISOString()),
    'returnShippedAt': value.returnShippedAt === undefined ? undefined : (value.returnShippedAt === null ? null : value.returnShippedAt.toISOString()),
    'conditionPhotosReturn': value.conditionPhotosReturn,
    'inspection': ((value.inspection as Array<any>).map(ItemOkToJSON)),
    'boughtOutAt': value.boughtOutAt === undefined ? undefined : (value.boughtOutAt === null ? null : value.boughtOutAt.toISOString()),
    'buyoutCents': value.buyoutCents,
    'notReturnedAt': value.notReturnedAt === undefined ? undefined : (value.notReturnedAt === null ? null : value.notReturnedAt.toISOString()),
  };
}

