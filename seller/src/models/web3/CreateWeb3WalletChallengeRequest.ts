import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3WalletChallengeRequest {
  family: CreateWeb3WalletChallengeRequestFamilyEnum;
  address: string;
  chainId?: any | null;
}

export enum CreateWeb3WalletChallengeRequestFamilyEnum {
  Solana = 'solana',
  Evm = 'evm'
}

export function CreateWeb3WalletChallengeRequestFromJSON(json: any): CreateWeb3WalletChallengeRequest {
  return CreateWeb3WalletChallengeRequestFromJSONTyped(json, false);
}

export function CreateWeb3WalletChallengeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3WalletChallengeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'family': json['family'],
    'address': json['address'],
    'chainId': !exists(json, 'chainId') ? undefined : json['chainId'],
  };
}

export function CreateWeb3WalletChallengeRequestToJSON(value?: CreateWeb3WalletChallengeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'family': value.family,
    'address': value.address,
    'chainId': value.chainId,
  };
}

