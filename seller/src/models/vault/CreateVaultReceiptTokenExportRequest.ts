import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultReceiptTokenExportRequest {
  /**
   * The unit whose warehouse receipt goes out as a token.
   */
  vaultItemId: string;
  /**
   * One of the caller's own verified Solana wallets: it receives the token and pays the rent.
   */
  wallet: string;
  /**
   * The receipt token terms version the caller accepts (must be the current one).
   */
  acceptTerms: string;
}

export function CreateVaultReceiptTokenExportRequestFromJSON(json: any): CreateVaultReceiptTokenExportRequest {
  return CreateVaultReceiptTokenExportRequestFromJSONTyped(json, false);
}

export function CreateVaultReceiptTokenExportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenExportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'wallet': json['wallet'],
    'acceptTerms': json['acceptTerms'],
  };
}

export function CreateVaultReceiptTokenExportRequestToJSON(value?: CreateVaultReceiptTokenExportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'wallet': value.wallet,
    'acceptTerms': value.acceptTerms,
  };
}

