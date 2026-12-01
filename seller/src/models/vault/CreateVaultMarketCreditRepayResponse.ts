import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketCreditResponse,
  GetVaultMarketCreditResponseFromJSON,
  GetVaultMarketCreditResponseFromJSONTyped,
  GetVaultMarketCreditResponseToJSON,
} from './GetVaultMarketCreditResponse.ts';

export interface CreateVaultMarketCreditRepayResponse {
  paidCents: number;
  loan: GetVaultMarketCreditResponse;
}

export function CreateVaultMarketCreditRepayResponseFromJSON(json: any): CreateVaultMarketCreditRepayResponse {
  return CreateVaultMarketCreditRepayResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketCreditRepayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketCreditRepayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paidCents': json['paidCents'],
    'loan': GetVaultMarketCreditResponseFromJSON(json['loan']),
  };
}

export function CreateVaultMarketCreditRepayResponseToJSON(value?: CreateVaultMarketCreditRepayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paidCents': value.paidCents,
    'loan': GetVaultMarketCreditResponseToJSON(value.loan),
  };
}

