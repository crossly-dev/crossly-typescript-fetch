import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPassportResponseDataHistory {
  since: string;
}

export function GetBuyerPassportResponseDataHistoryFromJSON(json: any): GetBuyerPassportResponseDataHistory {
  return GetBuyerPassportResponseDataHistoryFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'since': json['since'],
  };
}

export function GetBuyerPassportResponseDataHistoryToJSON(value?: GetBuyerPassportResponseDataHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'since': value.since,
  };
}

