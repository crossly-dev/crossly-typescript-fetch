import { exists, mapValues } from '../../runtime.ts';
/**
 * The late/grace rules (constants.ts FUNDING_LATE_RULES), shown on Repayments.
 */
export interface GetFundingLineResponseDataLateRules {
  graceDays: number;
  reminderDays: Array<number>;
  freezesNewDraws: boolean;
  liftsWhenCaughtUp: boolean;
  collectionsAfterDays: number;
  lateFee: boolean;
  penaltyRate: boolean;
  accelerated: boolean;
}

export function GetFundingLineResponseDataLateRulesFromJSON(json: any): GetFundingLineResponseDataLateRules {
  return GetFundingLineResponseDataLateRulesFromJSONTyped(json, false);
}

export function GetFundingLineResponseDataLateRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponseDataLateRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graceDays': json['graceDays'],
    'reminderDays': json['reminderDays'],
    'freezesNewDraws': json['freezesNewDraws'],
    'liftsWhenCaughtUp': json['liftsWhenCaughtUp'],
    'collectionsAfterDays': json['collectionsAfterDays'],
    'lateFee': json['lateFee'],
    'penaltyRate': json['penaltyRate'],
    'accelerated': json['accelerated'],
  };
}

export function GetFundingLineResponseDataLateRulesToJSON(value?: GetFundingLineResponseDataLateRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graceDays': value.graceDays,
    'reminderDays': value.reminderDays,
    'freezesNewDraws': value.freezesNewDraws,
    'liftsWhenCaughtUp': value.liftsWhenCaughtUp,
    'collectionsAfterDays': value.collectionsAfterDays,
    'lateFee': value.lateFee,
    'penaltyRate': value.penaltyRate,
    'accelerated': value.accelerated,
  };
}

