import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareSeryResponseHoldersDistribution,
  GetBuyerVaultMarketShareSeryResponseHoldersDistributionFromJSON,
  GetBuyerVaultMarketShareSeryResponseHoldersDistributionFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseHoldersDistributionToJSON,
} from './GetBuyerVaultMarketShareSeryResponseHoldersDistribution.ts';

export interface GetBuyerVaultMarketShareSeryResponseHolders {
  holders: number;
  distribution: Array<GetBuyerVaultMarketShareSeryResponseHoldersDistribution>;
}

export function GetBuyerVaultMarketShareSeryResponseHoldersFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseHolders {
  return GetBuyerVaultMarketShareSeryResponseHoldersFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseHoldersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseHolders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'holders': json['holders'],
    'distribution': ((json['distribution'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseHoldersDistributionFromJSON)),
  };
}

export function GetBuyerVaultMarketShareSeryResponseHoldersToJSON(value?: GetBuyerVaultMarketShareSeryResponseHolders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'holders': value.holders,
    'distribution': ((value.distribution as Array<any>).map(GetBuyerVaultMarketShareSeryResponseHoldersDistributionToJSON)),
  };
}

