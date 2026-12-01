import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketProofOfReserveResponseMethod {
  version: number;
  leaf: string;
  node: string;
  ownerCommitment: string;
  hash: string;
}

export function GetVaultMarketProofOfReserveResponseMethodFromJSON(json: any): GetVaultMarketProofOfReserveResponseMethod {
  return GetVaultMarketProofOfReserveResponseMethodFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveResponseMethodFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveResponseMethod {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'leaf': json['leaf'],
    'node': json['node'],
    'ownerCommitment': json['ownerCommitment'],
    'hash': json['hash'],
  };
}

export function GetVaultMarketProofOfReserveResponseMethodToJSON(value?: GetVaultMarketProofOfReserveResponseMethod | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'leaf': value.leaf,
    'node': value.node,
    'ownerCommitment': value.ownerCommitment,
    'hash': value.hash,
  };
}

