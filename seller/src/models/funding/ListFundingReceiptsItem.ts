import { exists, mapValues } from '../../runtime.ts';
export interface ListFundingReceiptsItem {
  id: string;
  use: string;
  subjectType: string;
  subjectRef?: string | null;
  idempotencyKey: string;
  amountCents: number;
  chargedCents: number;
  drawId?: string | null;
  status: ListFundingReceiptsItemStatusEnum;
  error?: string | null;
  memo?: string | null;
  actorUserId?: string | null;
  createdAt: string;
  paidAt?: string | null;
}

export enum ListFundingReceiptsItemStatusEnum {
  Pending = 'pending',
  Failed = 'failed',
  Paid = 'paid'
}

export function ListFundingReceiptsItemFromJSON(json: any): ListFundingReceiptsItem {
  return ListFundingReceiptsItemFromJSONTyped(json, false);
}

export function ListFundingReceiptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingReceiptsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'use': json['use'],
    'subjectType': json['subjectType'],
    'subjectRef': !exists(json, 'subjectRef') ? undefined : json['subjectRef'],
    'idempotencyKey': json['idempotencyKey'],
    'amountCents': json['amountCents'],
    'chargedCents': json['chargedCents'],
    'drawId': !exists(json, 'drawId') ? undefined : json['drawId'],
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'memo': !exists(json, 'memo') ? undefined : json['memo'],
    'actorUserId': !exists(json, 'actorUserId') ? undefined : json['actorUserId'],
    'createdAt': json['createdAt'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
  };
}

export function ListFundingReceiptsItemToJSON(value?: ListFundingReceiptsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'use': value.use,
    'subjectType': value.subjectType,
    'subjectRef': value.subjectRef,
    'idempotencyKey': value.idempotencyKey,
    'amountCents': value.amountCents,
    'chargedCents': value.chargedCents,
    'drawId': value.drawId,
    'status': value.status,
    'error': value.error,
    'memo': value.memo,
    'actorUserId': value.actorUserId,
    'createdAt': value.createdAt,
    'paidAt': value.paidAt,
  };
}

