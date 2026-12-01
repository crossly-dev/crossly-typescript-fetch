import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingLineResponseDataNextDue {
  dueAt: string;
  cents: number;
}

export function GetFundingLineResponseDataNextDueFromJSON(json: any): GetFundingLineResponseDataNextDue {
  return GetFundingLineResponseDataNextDueFromJSONTyped(json, false);
}

export function GetFundingLineResponseDataNextDueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponseDataNextDue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dueAt': json['dueAt'],
    'cents': json['cents'],
  };
}

export function GetFundingLineResponseDataNextDueToJSON(value?: GetFundingLineResponseDataNextDue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dueAt': value.dueAt,
    'cents': value.cents,
  };
}

