import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexFeedFundingResponseFunding {
  rateBps: number;
  hourlyBps: number;
  capped: boolean;
}

export function GetVaultMarketIndexFeedFundingResponseFundingFromJSON(json: any): GetVaultMarketIndexFeedFundingResponseFunding {
  return GetVaultMarketIndexFeedFundingResponseFundingFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedFundingResponseFundingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedFundingResponseFunding {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rateBps': json['rateBps'],
    'hourlyBps': json['hourlyBps'],
    'capped': json['capped'],
  };
}

export function GetVaultMarketIndexFeedFundingResponseFundingToJSON(value?: GetVaultMarketIndexFeedFundingResponseFunding | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rateBps': value.rateBps,
    'hourlyBps': value.hourlyBps,
    'capped': value.capped,
  };
}

