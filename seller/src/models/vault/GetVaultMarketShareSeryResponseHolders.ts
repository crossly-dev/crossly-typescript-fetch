import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareSeryResponseHoldersDistribution,
  GetVaultMarketShareSeryResponseHoldersDistributionFromJSON,
  GetVaultMarketShareSeryResponseHoldersDistributionFromJSONTyped,
  GetVaultMarketShareSeryResponseHoldersDistributionToJSON,
} from './GetVaultMarketShareSeryResponseHoldersDistribution.ts';

export interface GetVaultMarketShareSeryResponseHolders {
  holders: number;
  distribution: Array<GetVaultMarketShareSeryResponseHoldersDistribution>;
}

export function GetVaultMarketShareSeryResponseHoldersFromJSON(json: any): GetVaultMarketShareSeryResponseHolders {
  return GetVaultMarketShareSeryResponseHoldersFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryResponseHoldersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseHolders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'holders': json['holders'],
    'distribution': ((json['distribution'] as Array<any>).map(GetVaultMarketShareSeryResponseHoldersDistributionFromJSON)),
  };
}

export function GetVaultMarketShareSeryResponseHoldersToJSON(value?: GetVaultMarketShareSeryResponseHolders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'holders': value.holders,
    'distribution': ((value.distribution as Array<any>).map(GetVaultMarketShareSeryResponseHoldersDistributionToJSON)),
  };
}

