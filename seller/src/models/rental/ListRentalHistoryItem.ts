import { exists, mapValues } from '../../runtime.ts';
export interface ListRentalHistoryItem {
  statusLabel: string;
  overdue: boolean;
  renterName?: string | null;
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

export function ListRentalHistoryItemFromJSON(json: any): ListRentalHistoryItem {
  return ListRentalHistoryItemFromJSONTyped(json, false);
}

export function ListRentalHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRentalHistoryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'statusLabel': json['statusLabel'],
    'overdue': json['overdue'],
    'renterName': !exists(json, 'renterName') ? undefined : json['renterName'],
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

export function ListRentalHistoryItemToJSON(value?: ListRentalHistoryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'statusLabel': value.statusLabel,
    'overdue': value.overdue,
    'renterName': value.renterName,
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

