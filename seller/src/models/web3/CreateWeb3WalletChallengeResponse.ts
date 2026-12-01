import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3WalletChallengeResponse {
  walletId: string;
  message: string;
}

export function CreateWeb3WalletChallengeResponseFromJSON(json: any): CreateWeb3WalletChallengeResponse {
  return CreateWeb3WalletChallengeResponseFromJSONTyped(json, false);
}

export function CreateWeb3WalletChallengeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3WalletChallengeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    'message': json['message'],
  };
}

export function CreateWeb3WalletChallengeResponseToJSON(value?: CreateWeb3WalletChallengeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walletId': value.walletId,
    'message': value.message,
  };
}

