import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldContestMineResponseDataEntries {
  id: string;
  createdAt: Date;
  userId: string;
  attempts: number;
  stripePaymentIntentId?: string | null;
  contestId: string;
  bestScore?: number | null;
  bestAt?: Date | null;
  paymentState: GetWorldContestMineResponseDataEntriesPaymentStateEnum;
}

export enum GetWorldContestMineResponseDataEntriesPaymentStateEnum {
  Pending = 'pending',
  None = 'none',
  Failed = 'failed',
  Refunded = 'refunded',
  Paid = 'paid'
}

export function GetWorldContestMineResponseDataEntriesFromJSON(json: any): GetWorldContestMineResponseDataEntries {
  return GetWorldContestMineResponseDataEntriesFromJSONTyped(json, false);
}

export function GetWorldContestMineResponseDataEntriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldContestMineResponseDataEntries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'attempts': json['attempts'],
    'stripePaymentIntentId': !exists(json, 'stripePaymentIntentId') ? undefined : json['stripePaymentIntentId'],
    'contestId': json['contestId'],
    'bestScore': !exists(json, 'bestScore') ? undefined : json['bestScore'],
    'bestAt': !exists(json, 'bestAt') ? undefined : (json['bestAt'] === null ? null : new Date(json['bestAt'])),
    'paymentState': json['paymentState'],
  };
}

export function GetWorldContestMineResponseDataEntriesToJSON(value?: GetWorldContestMineResponseDataEntries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'attempts': value.attempts,
    'stripePaymentIntentId': value.stripePaymentIntentId,
    'contestId': value.contestId,
    'bestScore': value.bestScore,
    'bestAt': value.bestAt === undefined ? undefined : (value.bestAt === null ? null : value.bestAt.toISOString()),
    'paymentState': value.paymentState,
  };
}

