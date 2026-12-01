import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionResponseDataDashboardMint {
  minted: number;
  maxSupply: number;
  revenueWei: string;
  withdrawableWei: string;
  platformBps: number;
}

export function GetCreatorCollectionResponseDataDashboardMintFromJSON(json: any): GetCreatorCollectionResponseDataDashboardMint {
  return GetCreatorCollectionResponseDataDashboardMintFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataDashboardMintFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataDashboardMint {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minted': json['minted'],
    'maxSupply': json['maxSupply'],
    'revenueWei': json['revenueWei'],
    'withdrawableWei': json['withdrawableWei'],
    'platformBps': json['platformBps'],
  };
}

export function GetCreatorCollectionResponseDataDashboardMintToJSON(value?: GetCreatorCollectionResponseDataDashboardMint | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minted': value.minted,
    'maxSupply': value.maxSupply,
    'revenueWei': value.revenueWei,
    'withdrawableWei': value.withdrawableWei,
    'platformBps': value.platformBps,
  };
}

