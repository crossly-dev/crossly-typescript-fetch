import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketProofOfReserveResponseLatestAnchor {
  anchored: boolean;
  signature?: string | null;
  signer?: string | null;
  cluster?: string | null;
  at?: string;
  explorerUrl?: string;
  reason?: GetVaultMarketProofOfReserveResponseLatestAnchorReasonEnum;
}

export enum GetVaultMarketProofOfReserveResponseLatestAnchorReasonEnum {
  Off = 'off',
  Pending = 'pending',
  Retrying = 'retrying'
}

export function GetVaultMarketProofOfReserveResponseLatestAnchorFromJSON(json: any): GetVaultMarketProofOfReserveResponseLatestAnchor {
  return GetVaultMarketProofOfReserveResponseLatestAnchorFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveResponseLatestAnchorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveResponseLatestAnchor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'anchored': json['anchored'],
    'signature': !exists(json, 'signature') ? undefined : json['signature'],
    'signer': !exists(json, 'signer') ? undefined : json['signer'],
    'cluster': !exists(json, 'cluster') ? undefined : json['cluster'],
    'at': !exists(json, 'at') ? undefined : json['at'],
    'explorerUrl': !exists(json, 'explorerUrl') ? undefined : json['explorerUrl'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetVaultMarketProofOfReserveResponseLatestAnchorToJSON(value?: GetVaultMarketProofOfReserveResponseLatestAnchor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'anchored': value.anchored,
    'signature': value.signature,
    'signer': value.signer,
    'cluster': value.cluster,
    'at': value.at,
    'explorerUrl': value.explorerUrl,
    'reason': value.reason,
  };
}

