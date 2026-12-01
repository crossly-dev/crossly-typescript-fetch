import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketP2pLoanRefiAuctionRequest {
  startAprBps?: number | null;
  hours?: number | null;
}

export function CreateVaultMarketP2pLoanRefiAuctionRequestFromJSON(json: any): CreateVaultMarketP2pLoanRefiAuctionRequest {
  return CreateVaultMarketP2pLoanRefiAuctionRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketP2pLoanRefiAuctionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pLoanRefiAuctionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startAprBps': !exists(json, 'startAprBps') ? undefined : json['startAprBps'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
  };
}

export function CreateVaultMarketP2pLoanRefiAuctionRequestToJSON(value?: CreateVaultMarketP2pLoanRefiAuctionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startAprBps': value.startAprBps,
    'hours': value.hours,
  };
}

