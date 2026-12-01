import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketP2pLoanRepayRequest {
  requestId?: string;
  amountCents?: number | null;
}

export function CreateVaultMarketP2pLoanRepayRequestFromJSON(json: any): CreateVaultMarketP2pLoanRepayRequest {
  return CreateVaultMarketP2pLoanRepayRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketP2pLoanRepayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pLoanRepayRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
  };
}

export function CreateVaultMarketP2pLoanRepayRequestToJSON(value?: CreateVaultMarketP2pLoanRepayRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requestId': value.requestId,
    'amountCents': value.amountCents,
  };
}

