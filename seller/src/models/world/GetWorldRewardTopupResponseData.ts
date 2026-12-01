import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceRewardCloseResponseDataPool,
  CreateWorldExperienceRewardCloseResponseDataPoolFromJSON,
  CreateWorldExperienceRewardCloseResponseDataPoolFromJSONTyped,
  CreateWorldExperienceRewardCloseResponseDataPoolToJSON,
} from './CreateWorldExperienceRewardCloseResponseDataPool.ts';

export interface GetWorldRewardTopupResponseData {
  id: string;
  experienceId: string;
  status: GetWorldRewardTopupResponseDataStatusEnum;
  amountCents: number;
  feeCents: number;
  totalCents: number;
  currency: string;
  expiresAt: string;
  paidAt?: string | null;
  returnedCents: number;
  reversedCents: number;
  checkoutPath: string;
  checkoutUrl: string;
  experienceName: string;
  pool?: CreateWorldExperienceRewardCloseResponseDataPool | null;
}

export enum GetWorldRewardTopupResponseDataStatusEnum {
  Expired = 'expired',
  Cancelled = 'cancelled',
  Open = 'open',
  Paid = 'paid',
  Refused = 'refused',
  Paying = 'paying'
}

export function GetWorldRewardTopupResponseDataFromJSON(json: any): GetWorldRewardTopupResponseData {
  return GetWorldRewardTopupResponseDataFromJSONTyped(json, false);
}

export function GetWorldRewardTopupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRewardTopupResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'experienceId': json['experienceId'],
    'status': json['status'],
    'amountCents': json['amountCents'],
    'feeCents': json['feeCents'],
    'totalCents': json['totalCents'],
    'currency': json['currency'],
    'expiresAt': json['expiresAt'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
    'returnedCents': json['returnedCents'],
    'reversedCents': json['reversedCents'],
    'checkoutPath': json['checkoutPath'],
    'checkoutUrl': json['checkoutUrl'],
    'experienceName': json['experienceName'],
    'pool': !exists(json, 'pool') ? undefined : CreateWorldExperienceRewardCloseResponseDataPoolFromJSON(json['pool']),
  };
}

export function GetWorldRewardTopupResponseDataToJSON(value?: GetWorldRewardTopupResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'experienceId': value.experienceId,
    'status': value.status,
    'amountCents': value.amountCents,
    'feeCents': value.feeCents,
    'totalCents': value.totalCents,
    'currency': value.currency,
    'expiresAt': value.expiresAt,
    'paidAt': value.paidAt,
    'returnedCents': value.returnedCents,
    'reversedCents': value.reversedCents,
    'checkoutPath': value.checkoutPath,
    'checkoutUrl': value.checkoutUrl,
    'experienceName': value.experienceName,
    'pool': CreateWorldExperienceRewardCloseResponseDataPoolToJSON(value.pool),
  };
}

