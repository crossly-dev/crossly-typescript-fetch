import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketProofOfReserveResponseAnchoring {
  on: boolean;
  signer?: string | null;
  memoFormat: string;
}

export function GetVaultMarketProofOfReserveResponseAnchoringFromJSON(json: any): GetVaultMarketProofOfReserveResponseAnchoring {
  return GetVaultMarketProofOfReserveResponseAnchoringFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveResponseAnchoringFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveResponseAnchoring {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'on': json['on'],
    'signer': !exists(json, 'signer') ? undefined : json['signer'],
    'memoFormat': json['memoFormat'],
  };
}

export function GetVaultMarketProofOfReserveResponseAnchoringToJSON(value?: GetVaultMarketProofOfReserveResponseAnchoring | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'on': value.on,
    'signer': value.signer,
    'memoFormat': value.memoFormat,
  };
}

