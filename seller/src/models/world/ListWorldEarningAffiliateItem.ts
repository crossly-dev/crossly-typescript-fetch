import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldEarningAffiliateItem {
  id: string;
  experienceId?: string | null;
  touchKind: string;
  touchedAt: string;
  feeCents: number;
  realisedFeeCents: number;
  affiliateBps: number;
  affiliateCents: number;
  state: ListWorldEarningAffiliateItemStateEnum;
  voidReason?: string | null;
  realisedAt?: string | null;
  createdAt: string;
}

export enum ListWorldEarningAffiliateItemStateEnum {
  Pending = 'pending',
  Void = 'void',
  Reversed = 'reversed',
  Posted = 'posted'
}

export function ListWorldEarningAffiliateItemFromJSON(json: any): ListWorldEarningAffiliateItem {
  return ListWorldEarningAffiliateItemFromJSONTyped(json, false);
}

export function ListWorldEarningAffiliateItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldEarningAffiliateItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'experienceId': !exists(json, 'experienceId') ? undefined : json['experienceId'],
    'touchKind': json['touchKind'],
    'touchedAt': json['touchedAt'],
    'feeCents': json['feeCents'],
    'realisedFeeCents': json['realisedFeeCents'],
    'affiliateBps': json['affiliateBps'],
    'affiliateCents': json['affiliateCents'],
    'state': json['state'],
    'voidReason': !exists(json, 'voidReason') ? undefined : json['voidReason'],
    'realisedAt': !exists(json, 'realisedAt') ? undefined : json['realisedAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListWorldEarningAffiliateItemToJSON(value?: ListWorldEarningAffiliateItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'experienceId': value.experienceId,
    'touchKind': value.touchKind,
    'touchedAt': value.touchedAt,
    'feeCents': value.feeCents,
    'realisedFeeCents': value.realisedFeeCents,
    'affiliateBps': value.affiliateBps,
    'affiliateCents': value.affiliateCents,
    'state': value.state,
    'voidReason': value.voidReason,
    'realisedAt': value.realisedAt,
    'createdAt': value.createdAt,
  };
}

