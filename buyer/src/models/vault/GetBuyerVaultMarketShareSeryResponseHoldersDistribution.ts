import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryResponseHoldersDistribution {
  rank: number;
  shares: number;
  bps: number;
  pctText: string;
  you: boolean;
}

export function GetBuyerVaultMarketShareSeryResponseHoldersDistributionFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseHoldersDistribution {
  return GetBuyerVaultMarketShareSeryResponseHoldersDistributionFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseHoldersDistributionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseHoldersDistribution {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rank': json['rank'],
    'shares': json['shares'],
    'bps': json['bps'],
    'pctText': json['pctText'],
    'you': json['you'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseHoldersDistributionToJSON(value?: GetBuyerVaultMarketShareSeryResponseHoldersDistribution | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rank': value.rank,
    'shares': value.shares,
    'bps': value.bps,
    'pctText': value.pctText,
    'you': value.you,
  };
}

