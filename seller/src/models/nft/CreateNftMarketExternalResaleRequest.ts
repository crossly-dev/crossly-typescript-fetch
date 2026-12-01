import { exists, mapValues } from '../../runtime.ts';
export interface CreateNftMarketExternalResaleRequest {
  mintAddress: string;
  grossSaleCents: any | null;
  txSig: string;
}

export function CreateNftMarketExternalResaleRequestFromJSON(json: any): CreateNftMarketExternalResaleRequest {
  return CreateNftMarketExternalResaleRequestFromJSONTyped(json, false);
}

export function CreateNftMarketExternalResaleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNftMarketExternalResaleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mintAddress': json['mintAddress'],
    'grossSaleCents': json['grossSaleCents'],
    'txSig': json['txSig'],
  };
}

export function CreateNftMarketExternalResaleRequestToJSON(value?: CreateNftMarketExternalResaleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mintAddress': value.mintAddress,
    'grossSaleCents': value.grossSaleCents,
    'txSig': value.txSig,
  };
}

