import { exists, mapValues } from '../../runtime.ts';
export interface CreateRestockOrderPayWithFundingRequest {
  /**
   * The APR the seller was shown (POST /funding/draws/quote); a rate that moved since refuses.
   */
  acceptedAprBps: number;
  /**
   * The supplier's invoice reference: needed when the supplier has no Crossly account.
   */
  invoiceRef?: string | null;
  invoiceUrl?: string | null;
}

export function CreateRestockOrderPayWithFundingRequestFromJSON(json: any): CreateRestockOrderPayWithFundingRequest {
  return CreateRestockOrderPayWithFundingRequestFromJSONTyped(json, false);
}

export function CreateRestockOrderPayWithFundingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderPayWithFundingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'acceptedAprBps': json['acceptedAprBps'],
    'invoiceRef': !exists(json, 'invoiceRef') ? undefined : json['invoiceRef'],
    'invoiceUrl': !exists(json, 'invoiceUrl') ? undefined : json['invoiceUrl'],
  };
}

export function CreateRestockOrderPayWithFundingRequestToJSON(value?: CreateRestockOrderPayWithFundingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'acceptedAprBps': value.acceptedAprBps,
    'invoiceRef': value.invoiceRef,
    'invoiceUrl': value.invoiceUrl,
  };
}

