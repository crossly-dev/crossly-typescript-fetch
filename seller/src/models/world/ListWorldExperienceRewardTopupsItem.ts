import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceRewardTopupsItem {
  id: string;
  experienceId: string;
  status: ListWorldExperienceRewardTopupsItemStatusEnum;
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
}

export enum ListWorldExperienceRewardTopupsItemStatusEnum {
  Expired = 'expired',
  Cancelled = 'cancelled',
  Open = 'open',
  Paid = 'paid',
  Refused = 'refused',
  Paying = 'paying'
}

export function ListWorldExperienceRewardTopupsItemFromJSON(json: any): ListWorldExperienceRewardTopupsItem {
  return ListWorldExperienceRewardTopupsItemFromJSONTyped(json, false);
}

export function ListWorldExperienceRewardTopupsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceRewardTopupsItem {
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
  };
}

export function ListWorldExperienceRewardTopupsItemToJSON(value?: ListWorldExperienceRewardTopupsItem | null): any {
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
  };
}

