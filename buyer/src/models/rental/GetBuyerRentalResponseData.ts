import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerRentalResponseDataInspection,
  BuyerRentalResponseDataInspectionFromJSON,
  BuyerRentalResponseDataInspectionFromJSONTyped,
  BuyerRentalResponseDataInspectionToJSON,
} from '../common/BuyerRentalResponseDataInspection.ts';
import {
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellation,
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSON,
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSONTyped,
  CreateBuyerCatalogListingRentalQuoteResponseDataCancellationToJSON,
} from '../catalog/CreateBuyerCatalogListingRentalQuoteResponseDataCancellation.ts';
import {
  GetBuyerRentalResponseDataBuyout,
  GetBuyerRentalResponseDataBuyoutFromJSON,
  GetBuyerRentalResponseDataBuyoutFromJSONTyped,
  GetBuyerRentalResponseDataBuyoutToJSON,
} from './GetBuyerRentalResponseDataBuyout.ts';
import {
  GetBuyerRentalResponseDataEvents,
  GetBuyerRentalResponseDataEventsFromJSON,
  GetBuyerRentalResponseDataEventsFromJSONTyped,
  GetBuyerRentalResponseDataEventsToJSON,
} from './GetBuyerRentalResponseDataEvents.ts';
import {
  GetBuyerRentalResponseDataExtension,
  GetBuyerRentalResponseDataExtensionFromJSON,
  GetBuyerRentalResponseDataExtensionFromJSONTyped,
  GetBuyerRentalResponseDataExtensionToJSON,
} from './GetBuyerRentalResponseDataExtension.ts';
import {
  GetBuyerRentalResponseDataExtensions,
  GetBuyerRentalResponseDataExtensionsFromJSON,
  GetBuyerRentalResponseDataExtensionsFromJSONTyped,
  GetBuyerRentalResponseDataExtensionsToJSON,
} from './GetBuyerRentalResponseDataExtensions.ts';
import {
  GetBuyerRentalResponseDataPayments,
  GetBuyerRentalResponseDataPaymentsFromJSON,
  GetBuyerRentalResponseDataPaymentsFromJSONTyped,
  GetBuyerRentalResponseDataPaymentsToJSON,
} from './GetBuyerRentalResponseDataPayments.ts';
import {
  GetBuyerRentalResponseDataShipping,
  GetBuyerRentalResponseDataShippingFromJSON,
  GetBuyerRentalResponseDataShippingFromJSONTyped,
  GetBuyerRentalResponseDataShippingToJSON,
} from './GetBuyerRentalResponseDataShipping.ts';
import {
  GetBuyerRentalResponseDataTimeline,
  GetBuyerRentalResponseDataTimelineFromJSON,
  GetBuyerRentalResponseDataTimelineFromJSONTyped,
  GetBuyerRentalResponseDataTimelineToJSON,
} from './GetBuyerRentalResponseDataTimeline.ts';

export interface GetBuyerRentalResponseData {
  listingId?: string | null;
  threadId?: string | null;
  shipping: GetBuyerRentalResponseDataShipping;
  depositStatus: GetBuyerRentalResponseDataDepositStatusEnum;
  statusLabel: string;
  overdue: boolean;
  renterName?: string | null;
  timeline: Array<GetBuyerRentalResponseDataTimeline>;
  events: Array<GetBuyerRentalResponseDataEvents>;
  extensions: Array<GetBuyerRentalResponseDataExtensions>;
  extension: GetBuyerRentalResponseDataExtension;
  buyout: GetBuyerRentalResponseDataBuyout;
  inspection: Array<BuyerRentalResponseDataInspection>;
  checklist: Array<string>;
  returnPolicy?: string | null;
  policy?: { [key: string]: any; } | null;
  claimWindowDays: number;
  cancellation: CreateBuyerCatalogListingRentalQuoteResponseDataCancellation;
  claimWindowEndsAt?: string | null;
  daysLeft?: number | null;
  actions: Array<string>;
  payments: GetBuyerRentalResponseDataPayments;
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

export enum GetBuyerRentalResponseDataDepositStatusEnum {
  Held = 'held',
  Claimed = 'claimed',
  Returned = 'returned',
  Waived = 'waived',
  ClaimOpen = 'claim_open'
}

export function GetBuyerRentalResponseDataFromJSON(json: any): GetBuyerRentalResponseData {
  return GetBuyerRentalResponseDataFromJSONTyped(json, false);
}

export function GetBuyerRentalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'threadId': !exists(json, 'threadId') ? undefined : json['threadId'],
    'shipping': GetBuyerRentalResponseDataShippingFromJSON(json['shipping']),
    'depositStatus': json['depositStatus'],
    'statusLabel': json['statusLabel'],
    'overdue': json['overdue'],
    'renterName': !exists(json, 'renterName') ? undefined : json['renterName'],
    'timeline': ((json['timeline'] as Array<any>).map(GetBuyerRentalResponseDataTimelineFromJSON)),
    'events': ((json['events'] as Array<any>).map(GetBuyerRentalResponseDataEventsFromJSON)),
    'extensions': ((json['extensions'] as Array<any>).map(GetBuyerRentalResponseDataExtensionsFromJSON)),
    'extension': GetBuyerRentalResponseDataExtensionFromJSON(json['extension']),
    'buyout': GetBuyerRentalResponseDataBuyoutFromJSON(json['buyout']),
    'inspection': ((json['inspection'] as Array<any>).map(BuyerRentalResponseDataInspectionFromJSON)),
    'checklist': json['checklist'],
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
    'policy': !exists(json, 'policy') ? undefined : json['policy'],
    'claimWindowDays': json['claimWindowDays'],
    'cancellation': CreateBuyerCatalogListingRentalQuoteResponseDataCancellationFromJSON(json['cancellation']),
    'claimWindowEndsAt': !exists(json, 'claimWindowEndsAt') ? undefined : json['claimWindowEndsAt'],
    'daysLeft': !exists(json, 'daysLeft') ? undefined : json['daysLeft'],
    'actions': json['actions'],
    'payments': GetBuyerRentalResponseDataPaymentsFromJSON(json['payments']),
    'shippedAt': !exists(json, 'shippedAt') ? undefined : json['shippedAt'],
    'returnedAt': !exists(json, 'returnedAt') ? undefined : json['returnedAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
    'createdAt': json['createdAt'],
    'shipTo': !exists(json, 'shipTo') ? undefined : json['shipTo'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'payoutTiming': !exists(json, 'payoutTiming') ? undefined : json['payoutTiming'],
    'payoutReleasedAt': !exists(json, 'payoutReleasedAt') ? undefined : json['payoutReleasedAt'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'crosslyFeeCents': !exists(json, 'crosslyFeeCents') ? undefined : json['crosslyFeeCents'],
    'id': json['id'],
    'status': json['status'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': json['title'],
    'imageUrl': json['imageUrl'],
    'startDate': json['startDate'],
    'endDate': json['endDate'],
    'days': json['days'],
    'rentCents': json['rentCents'],
    'shippingCents': json['shippingCents'],
    'depositCents': json['depositCents'],
    'outboundTracking': !exists(json, 'outboundTracking') ? undefined : json['outboundTracking'],
    'returnTracking': !exists(json, 'returnTracking') ? undefined : json['returnTracking'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'claimCents': json['claimCents'],
    'claimNote': !exists(json, 'claimNote') ? undefined : json['claimNote'],
    'claimPhotos': json['claimPhotos'],
    'claimDisputed': json['claimDisputed'],
    'conditionPhotosOut': json['conditionPhotosOut'],
    'conditionPhotosIn': json['conditionPhotosIn'],
    'approvalDueAt': !exists(json, 'approvalDueAt') ? undefined : json['approvalDueAt'],
    'depositRefundedCents': json['depositRefundedCents'],
    'unit': json['unit'],
    'fulfilment': json['fulfilment'],
    'cleaningFeeCents': json['cleaningFeeCents'],
    'damageWaiver': json['damageWaiver'],
    'damageWaiverCents': json['damageWaiverCents'],
    'lateFeeCents': json['lateFeeCents'],
    'rentRefundedCents': json['rentRefundedCents'],
    'buyoutCents': !exists(json, 'buyoutCents') ? undefined : json['buyoutCents'],
    'charges': json['charges'],
    'conditionPhotosReturn': json['conditionPhotosReturn'],
    'approvedAt': !exists(json, 'approvedAt') ? undefined : json['approvedAt'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : json['deliveredAt'],
    'returnShippedAt': !exists(json, 'returnShippedAt') ? undefined : json['returnShippedAt'],
    'inspectedAt': !exists(json, 'inspectedAt') ? undefined : json['inspectedAt'],
    'boughtOutAt': !exists(json, 'boughtOutAt') ? undefined : json['boughtOutAt'],
  };
}

export function GetBuyerRentalResponseDataToJSON(value?: GetBuyerRentalResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'threadId': value.threadId,
    'shipping': GetBuyerRentalResponseDataShippingToJSON(value.shipping),
    'depositStatus': value.depositStatus,
    'statusLabel': value.statusLabel,
    'overdue': value.overdue,
    'renterName': value.renterName,
    'timeline': ((value.timeline as Array<any>).map(GetBuyerRentalResponseDataTimelineToJSON)),
    'events': ((value.events as Array<any>).map(GetBuyerRentalResponseDataEventsToJSON)),
    'extensions': ((value.extensions as Array<any>).map(GetBuyerRentalResponseDataExtensionsToJSON)),
    'extension': GetBuyerRentalResponseDataExtensionToJSON(value.extension),
    'buyout': GetBuyerRentalResponseDataBuyoutToJSON(value.buyout),
    'inspection': ((value.inspection as Array<any>).map(BuyerRentalResponseDataInspectionToJSON)),
    'checklist': value.checklist,
    'returnPolicy': value.returnPolicy,
    'policy': value.policy,
    'claimWindowDays': value.claimWindowDays,
    'cancellation': CreateBuyerCatalogListingRentalQuoteResponseDataCancellationToJSON(value.cancellation),
    'claimWindowEndsAt': value.claimWindowEndsAt,
    'daysLeft': value.daysLeft,
    'actions': value.actions,
    'payments': GetBuyerRentalResponseDataPaymentsToJSON(value.payments),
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

