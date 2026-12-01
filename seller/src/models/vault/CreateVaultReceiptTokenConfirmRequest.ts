import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultReceiptTokenConfirmRequest {
  /**
   * The signature the wallet returned, recorded only when it landed. The chain state decides either way.
   */
  signature?: string;
}

export function CreateVaultReceiptTokenConfirmRequestFromJSON(json: any): CreateVaultReceiptTokenConfirmRequest {
  return CreateVaultReceiptTokenConfirmRequestFromJSONTyped(json, false);
}

export function CreateVaultReceiptTokenConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenConfirmRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'signature': !exists(json, 'signature') ? undefined : json['signature'],
  };
}

export function CreateVaultReceiptTokenConfirmRequestToJSON(value?: CreateVaultReceiptTokenConfirmRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'signature': value.signature,
  };
}

