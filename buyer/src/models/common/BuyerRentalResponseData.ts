import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerRentalResponseDataInspection,
  BuyerRentalResponseDataInspectionFromJSON,
  BuyerRentalResponseDataInspectionFromJSONTyped,
  BuyerRentalResponseDataInspectionToJSON,
} from './BuyerRentalResponseDataInspection.ts';

export interface BuyerRentalResponseData {
  id: string;
  platformListingId: string;
  renterUserId: string;
  sellerUserId: string;
  /**
   * 1056: the store the booking was made in — its offer's. SET NULL: a booking is money history and outlives its store.
   */
  storefrontId?: string | null;
  startDate: string;
  endDate: string;
  days: number;
  rentCents: number;
  shippingCents: number;
  depositCents: number;
  crosslyFeeCents: number;
  status: string;
  stripePaymentIntentId?: string | null;
  /**
   * 1060: the Stripe Connect account this row's money was sent to (the store's or the owner's), stamped at charge time.
   */
  payoutAccountId?: string | null;
  shipTo: { [key: string]: any; };
  shipFrom?: { [key: string]: any; } | null;
  outboundLabelUrl?: string | null;
  outboundTracking?: string | null;
  returnLabelUrl?: string | null;
  returnTracking?: string | null;
  shippedAt?: Date | null;
  returnedAt?: Date | null;
  claimCents: number;
  claimNote?: string | null;
  claimPhotos: Array<string>;
  claimedAt?: Date | null;
  claimDisputed: boolean;
  depositRefundedCents: number;
  /**
   * 0482: when a requested booking lapses if the seller hasn't approved it.
   */
  approvalDueAt?: Date | null;
  /**
   * 0482: the item's condition, photographed by the seller before it ships and by the renter on arrival.
   */
  conditionPhotosOut: Array<string>;
  conditionPhotosIn: Array<string>;
  /**
   * 1129: the unit of the offer this booking holds (1-based).
   */
  unitIndex: number;
  /**
   * 1129: the quote it was charged at — lines, fees, waiver, discounts (shared/rentals RentalQuote).
   */
  charges: { [key: string]: any; };
  /**
   * 1129: the resolved options at booking (cancellation tiers, late fees, buy-out), so a later edit never rewrites a booking's terms.
   */
  terms: { [key: string]: any; };
  /**
   * 1129: 'ship' | 'pickup'.
   */
  fulfilment: string;
  damageWaiver: boolean;
  cleaningFeeCents: number;
  damageWaiverCents: number;
  lateFeeCents: number;
  /**
   * 1129: rent handed back (cancellation tier, early return).
   */
  rentRefundedCents: number;
  /**
   * 1129: 'on_start' (transferred with the charge) | 'on_return' (held until it is back).
   */
  payoutTiming: string;
  payoutReleasedAt?: Date | null;
  approvedAt?: Date | null;
  deliveredAt?: Date | null;
  returnShippedAt?: Date | null;
  inspectedAt?: Date | null;
  /**
   * 1129: the seller's photos of it as it came back.
   */
  conditionPhotosReturn: Array<string>;
  /**
   * 1129: the inspection checklist as ticked ({ item, ok }).
   */
  inspection: Array<BuyerRentalResponseDataInspection>;
  boughtOutAt?: Date | null;
  buyoutCents?: number | null;
  notReturnedAt?: Date | null;
  /**
   * 1129: the Orders row this booking shows as (orders.channel 'rental').
   */
  orderId?: string | null;
  closedAt?: Date | null;
  cancelledAt?: Date | null;
  createdAt: Date;
}

export function BuyerRentalResponseDataFromJSON(json: any): BuyerRentalResponseData {
  return BuyerRentalResponseDataFromJSONTyped(json, false);
}

export function BuyerRentalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRentalResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platformListingId': json['platformListingId'],
    'renterUserId': json['renterUserId'],
    'sellerUserId': json['sellerUserId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'startDate': json['startDate'],
    'endDate': json['endDate'],
    'days': json['days'],
    'rentCents': json['rentCents'],
    'shippingCents': json['shippingCents'],
    'depositCents': json['depositCents'],
    'crosslyFeeCents': json['crosslyFeeCents'],
    'status': json['status'],
    'stripePaymentIntentId': !exists(json, 'stripePaymentIntentId') ? undefined : json['stripePaymentIntentId'],
    'payoutAccountId': !exists(json, 'payoutAccountId') ? undefined : json['payoutAccountId'],
    'shipTo': json['shipTo'],
    'shipFrom': !exists(json, 'shipFrom') ? undefined : json['shipFrom'],
    'outboundLabelUrl': !exists(json, 'outboundLabelUrl') ? undefined : json['outboundLabelUrl'],
    'outboundTracking': !exists(json, 'outboundTracking') ? undefined : json['outboundTracking'],
    'returnLabelUrl': !exists(json, 'returnLabelUrl') ? undefined : json['returnLabelUrl'],
    'returnTracking': !exists(json, 'returnTracking') ? undefined : json['returnTracking'],
    'shippedAt': !exists(json, 'shippedAt') ? undefined : (json['shippedAt'] === null ? null : new Date(json['shippedAt'])),
    'returnedAt': !exists(json, 'returnedAt') ? undefined : (json['returnedAt'] === null ? null : new Date(json['returnedAt'])),
    'claimCents': json['claimCents'],
    'claimNote': !exists(json, 'claimNote') ? undefined : json['claimNote'],
    'claimPhotos': json['claimPhotos'],
    'claimedAt': !exists(json, 'claimedAt') ? undefined : (json['claimedAt'] === null ? null : new Date(json['claimedAt'])),
    'claimDisputed': json['claimDisputed'],
    'depositRefundedCents': json['depositRefundedCents'],
    'approvalDueAt': !exists(json, 'approvalDueAt') ? undefined : (json['approvalDueAt'] === null ? null : new Date(json['approvalDueAt'])),
    'conditionPhotosOut': json['conditionPhotosOut'],
    'conditionPhotosIn': json['conditionPhotosIn'],
    'unitIndex': json['unitIndex'],
    'charges': json['charges'],
    'terms': json['terms'],
    'fulfilment': json['fulfilment'],
    'damageWaiver': json['damageWaiver'],
    'cleaningFeeCents': json['cleaningFeeCents'],
    'damageWaiverCents': json['damageWaiverCents'],
    'lateFeeCents': json['lateFeeCents'],
    'rentRefundedCents': json['rentRefundedCents'],
    'payoutTiming': json['payoutTiming'],
    'payoutReleasedAt': !exists(json, 'payoutReleasedAt') ? undefined : (json['payoutReleasedAt'] === null ? null : new Date(json['payoutReleasedAt'])),
    'approvedAt': !exists(json, 'approvedAt') ? undefined : (json['approvedAt'] === null ? null : new Date(json['approvedAt'])),
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : (json['deliveredAt'] === null ? null : new Date(json['deliveredAt'])),
    'returnShippedAt': !exists(json, 'returnShippedAt') ? undefined : (json['returnShippedAt'] === null ? null : new Date(json['returnShippedAt'])),
    'inspectedAt': !exists(json, 'inspectedAt') ? undefined : (json['inspectedAt'] === null ? null : new Date(json['inspectedAt'])),
    'conditionPhotosReturn': json['conditionPhotosReturn'],
    'inspection': ((json['inspection'] as Array<any>).map(BuyerRentalResponseDataInspectionFromJSON)),
    'boughtOutAt': !exists(json, 'boughtOutAt') ? undefined : (json['boughtOutAt'] === null ? null : new Date(json['boughtOutAt'])),
    'buyoutCents': !exists(json, 'buyoutCents') ? undefined : json['buyoutCents'],
    'notReturnedAt': !exists(json, 'notReturnedAt') ? undefined : (json['notReturnedAt'] === null ? null : new Date(json['notReturnedAt'])),
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'closedAt': !exists(json, 'closedAt') ? undefined : (json['closedAt'] === null ? null : new Date(json['closedAt'])),
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : (json['cancelledAt'] === null ? null : new Date(json['cancelledAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function BuyerRentalResponseDataToJSON(value?: BuyerRentalResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platformListingId': value.platformListingId,
    'renterUserId': value.renterUserId,
    'sellerUserId': value.sellerUserId,
    'storefrontId': value.storefrontId,
    'startDate': value.startDate,
    'endDate': value.endDate,
    'days': value.days,
    'rentCents': value.rentCents,
    'shippingCents': value.shippingCents,
    'depositCents': value.depositCents,
    'crosslyFeeCents': value.crosslyFeeCents,
    'status': value.status,
    'stripePaymentIntentId': value.stripePaymentIntentId,
    'payoutAccountId': value.payoutAccountId,
    'shipTo': value.shipTo,
    'shipFrom': value.shipFrom,
    'outboundLabelUrl': value.outboundLabelUrl,
    'outboundTracking': value.outboundTracking,
    'returnLabelUrl': value.returnLabelUrl,
    'returnTracking': value.returnTracking,
    'shippedAt': value.shippedAt === undefined ? undefined : (value.shippedAt === null ? null : value.shippedAt.toISOString()),
    'returnedAt': value.returnedAt === undefined ? undefined : (value.returnedAt === null ? null : value.returnedAt.toISOString()),
    'claimCents': value.claimCents,
    'claimNote': value.claimNote,
    'claimPhotos': value.claimPhotos,
    'claimedAt': value.claimedAt === undefined ? undefined : (value.claimedAt === null ? null : value.claimedAt.toISOString()),
    'claimDisputed': value.claimDisputed,
    'depositRefundedCents': value.depositRefundedCents,
    'approvalDueAt': value.approvalDueAt === undefined ? undefined : (value.approvalDueAt === null ? null : value.approvalDueAt.toISOString()),
    'conditionPhotosOut': value.conditionPhotosOut,
    'conditionPhotosIn': value.conditionPhotosIn,
    'unitIndex': value.unitIndex,
    'charges': value.charges,
    'terms': value.terms,
    'fulfilment': value.fulfilment,
    'damageWaiver': value.damageWaiver,
    'cleaningFeeCents': value.cleaningFeeCents,
    'damageWaiverCents': value.damageWaiverCents,
    'lateFeeCents': value.lateFeeCents,
    'rentRefundedCents': value.rentRefundedCents,
    'payoutTiming': value.payoutTiming,
    'payoutReleasedAt': value.payoutReleasedAt === undefined ? undefined : (value.payoutReleasedAt === null ? null : value.payoutReleasedAt.toISOString()),
    'approvedAt': value.approvedAt === undefined ? undefined : (value.approvedAt === null ? null : value.approvedAt.toISOString()),
    'deliveredAt': value.deliveredAt === undefined ? undefined : (value.deliveredAt === null ? null : value.deliveredAt.toISOString()),
    'returnShippedAt': value.returnShippedAt === undefined ? undefined : (value.returnShippedAt === null ? null : value.returnShippedAt.toISOString()),
    'inspectedAt': value.inspectedAt === undefined ? undefined : (value.inspectedAt === null ? null : value.inspectedAt.toISOString()),
    'conditionPhotosReturn': value.conditionPhotosReturn,
    'inspection': ((value.inspection as Array<any>).map(BuyerRentalResponseDataInspectionToJSON)),
    'boughtOutAt': value.boughtOutAt === undefined ? undefined : (value.boughtOutAt === null ? null : value.boughtOutAt.toISOString()),
    'buyoutCents': value.buyoutCents,
    'notReturnedAt': value.notReturnedAt === undefined ? undefined : (value.notReturnedAt === null ? null : value.notReturnedAt.toISOString()),
    'orderId': value.orderId,
    'closedAt': value.closedAt === undefined ? undefined : (value.closedAt === null ? null : value.closedAt.toISOString()),
    'cancelledAt': value.cancelledAt === undefined ? undefined : (value.cancelledAt === null ? null : value.cancelledAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

