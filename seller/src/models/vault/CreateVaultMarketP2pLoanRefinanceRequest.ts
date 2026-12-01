import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketP2pLoanRefinanceRequest {
  requestId?: string;
  maxPayoffCents?: number | null;
}

export function CreateVaultMarketP2pLoanRefinanceRequestFromJSON(json: any): CreateVaultMarketP2pLoanRefinanceRequest {
  return CreateVaultMarketP2pLoanRefinanceRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketP2pLoanRefinanceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pLoanRefinanceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
    'maxPayoffCents': !exists(json, 'maxPayoffCents') ? undefined : json['maxPayoffCents'],
  };
}

export function CreateVaultMarketP2pLoanRefinanceRequestToJSON(value?: CreateVaultMarketP2pLoanRefinanceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requestId': value.requestId,
    'maxPayoffCents': value.maxPayoffCents,
  };
}

