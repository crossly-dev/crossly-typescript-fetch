import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionInsightResponseHoldersDistribution {
  bucket: string;
  wallets: number;
}

export function GetWeb3CollectionInsightResponseHoldersDistributionFromJSON(json: any): GetWeb3CollectionInsightResponseHoldersDistribution {
  return GetWeb3CollectionInsightResponseHoldersDistributionFromJSONTyped(json, false);
}

export function GetWeb3CollectionInsightResponseHoldersDistributionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionInsightResponseHoldersDistribution {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bucket': json['bucket'],
    'wallets': json['wallets'],
  };
}

export function GetWeb3CollectionInsightResponseHoldersDistributionToJSON(value?: GetWeb3CollectionInsightResponseHoldersDistribution | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bucket': value.bucket,
    'wallets': value.wallets,
  };
}

