import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingStatementResponseDataOneOf1Line {
  limitCents: number;
  rateBps: number;
  termDays: number;
  status: string;
  outstandingCents: number;
}

export function GetFundingStatementResponseDataOneOf1LineFromJSON(json: any): GetFundingStatementResponseDataOneOf1Line {
  return GetFundingStatementResponseDataOneOf1LineFromJSONTyped(json, false);
}

export function GetFundingStatementResponseDataOneOf1LineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingStatementResponseDataOneOf1Line {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'limitCents': json['limitCents'],
    'rateBps': json['rateBps'],
    'termDays': json['termDays'],
    'status': json['status'],
    'outstandingCents': json['outstandingCents'],
  };
}

export function GetFundingStatementResponseDataOneOf1LineToJSON(value?: GetFundingStatementResponseDataOneOf1Line | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'limitCents': value.limitCents,
    'rateBps': value.rateBps,
    'termDays': value.termDays,
    'status': value.status,
    'outstandingCents': value.outstandingCents,
  };
}

