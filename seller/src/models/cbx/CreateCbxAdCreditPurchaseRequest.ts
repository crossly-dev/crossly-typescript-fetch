import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxAdCreditPurchaseRequest {
  /**
   * The signature of the CBX transfer you sent to our revenue wallet.
   */
  txSig: string;
}

export function CreateCbxAdCreditPurchaseRequestFromJSON(json: any): CreateCbxAdCreditPurchaseRequest {
  return CreateCbxAdCreditPurchaseRequestFromJSONTyped(json, false);
}

export function CreateCbxAdCreditPurchaseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditPurchaseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'txSig': json['txSig'],
  };
}

export function CreateCbxAdCreditPurchaseRequestToJSON(value?: CreateCbxAdCreditPurchaseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'txSig': value.txSig,
  };
}

