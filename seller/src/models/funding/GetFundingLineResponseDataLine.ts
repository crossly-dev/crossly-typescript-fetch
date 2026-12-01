import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingLineResponseDataLine {
  id: string;
  status: string;
  frozenReason?: string | null;
  limitCents: number;
  earnedLimitCents: number;
  stakeBonusCents: number;
  availableCents: number;
  rateBps: number;
  termDays: number;
  limitComputedAt?: string | null;
  createdAt: string;
}

export function GetFundingLineResponseDataLineFromJSON(json: any): GetFundingLineResponseDataLine {
  return GetFundingLineResponseDataLineFromJSONTyped(json, false);
}

export function GetFundingLineResponseDataLineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponseDataLine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'frozenReason': !exists(json, 'frozenReason') ? undefined : json['frozenReason'],
    'limitCents': json['limitCents'],
    'earnedLimitCents': json['earnedLimitCents'],
    'stakeBonusCents': json['stakeBonusCents'],
    'availableCents': json['availableCents'],
    'rateBps': json['rateBps'],
    'termDays': json['termDays'],
    'limitComputedAt': !exists(json, 'limitComputedAt') ? undefined : json['limitComputedAt'],
    'createdAt': json['createdAt'],
  };
}

export function GetFundingLineResponseDataLineToJSON(value?: GetFundingLineResponseDataLine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'frozenReason': value.frozenReason,
    'limitCents': value.limitCents,
    'earnedLimitCents': value.earnedLimitCents,
    'stakeBonusCents': value.stakeBonusCents,
    'availableCents': value.availableCents,
    'rateBps': value.rateBps,
    'termDays': value.termDays,
    'limitComputedAt': value.limitComputedAt,
    'createdAt': value.createdAt,
  };
}

