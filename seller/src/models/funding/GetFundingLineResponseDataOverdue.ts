import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingLineResponseDataOverdue {
  oldestDueAt: string;
  cents: number;
  daysOverdue: number;
}

export function GetFundingLineResponseDataOverdueFromJSON(json: any): GetFundingLineResponseDataOverdue {
  return GetFundingLineResponseDataOverdueFromJSONTyped(json, false);
}

export function GetFundingLineResponseDataOverdueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponseDataOverdue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'oldestDueAt': json['oldestDueAt'],
    'cents': json['cents'],
    'daysOverdue': json['daysOverdue'],
  };
}

export function GetFundingLineResponseDataOverdueToJSON(value?: GetFundingLineResponseDataOverdue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'oldestDueAt': value.oldestDueAt,
    'cents': value.cents,
    'daysOverdue': value.daysOverdue,
  };
}

