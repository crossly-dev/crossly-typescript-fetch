import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3SolanaOfferConfirmRequest {
  signature: string;
  action: CreateWeb3SolanaOfferConfirmRequestActionEnum;
  seller?: string;
}

export enum CreateWeb3SolanaOfferConfirmRequestActionEnum {
  Accept = 'accept',
  Cancel = 'cancel'
}

export function CreateWeb3SolanaOfferConfirmRequestFromJSON(json: any): CreateWeb3SolanaOfferConfirmRequest {
  return CreateWeb3SolanaOfferConfirmRequestFromJSONTyped(json, false);
}

export function CreateWeb3SolanaOfferConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOfferConfirmRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'signature': json['signature'],
    'action': json['action'],
    'seller': !exists(json, 'seller') ? undefined : json['seller'],
  };
}

export function CreateWeb3SolanaOfferConfirmRequestToJSON(value?: CreateWeb3SolanaOfferConfirmRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'signature': value.signature,
    'action': value.action,
    'seller': value.seller,
  };
}

