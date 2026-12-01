import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultReceiptTokenRedeemRequest {
  /**
   * The verified Solana wallet that holds the token now and will sign the burn.
   */
  wallet: string;
}

export function CreateVaultReceiptTokenRedeemRequestFromJSON(json: any): CreateVaultReceiptTokenRedeemRequest {
  return CreateVaultReceiptTokenRedeemRequestFromJSONTyped(json, false);
}

export function CreateVaultReceiptTokenRedeemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenRedeemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wallet': json['wallet'],
  };
}

export function CreateVaultReceiptTokenRedeemRequestToJSON(value?: CreateVaultReceiptTokenRedeemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wallet': value.wallet,
  };
}

