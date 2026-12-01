import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareSeryResponseHoldersDistribution {
  rank: number;
  shares: number;
  bps: number;
  pctText: string;
  you: boolean;
}

export function GetVaultMarketShareSeryResponseHoldersDistributionFromJSON(json: any): GetVaultMarketShareSeryResponseHoldersDistribution {
  return GetVaultMarketShareSeryResponseHoldersDistributionFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryResponseHoldersDistributionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseHoldersDistribution {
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

export function GetVaultMarketShareSeryResponseHoldersDistributionToJSON(value?: GetVaultMarketShareSeryResponseHoldersDistribution | null): any {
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

