import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexFeedResponseFunding {
  clampBps8h: number;
  capBpsDay: number;
  interestBps8h: number;
  periodsPerDay: number;
  form: string;
}

export function GetVaultMarketIndexFeedResponseFundingFromJSON(json: any): GetVaultMarketIndexFeedResponseFunding {
  return GetVaultMarketIndexFeedResponseFundingFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedResponseFundingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedResponseFunding {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clampBps8h': json['clampBps8h'],
    'capBpsDay': json['capBpsDay'],
    'interestBps8h': json['interestBps8h'],
    'periodsPerDay': json['periodsPerDay'],
    'form': json['form'],
  };
}

export function GetVaultMarketIndexFeedResponseFundingToJSON(value?: GetVaultMarketIndexFeedResponseFunding | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clampBps8h': value.clampBps8h,
    'capBpsDay': value.capBpsDay,
    'interestBps8h': value.interestBps8h,
    'periodsPerDay': value.periodsPerDay,
    'form': value.form,
  };
}

