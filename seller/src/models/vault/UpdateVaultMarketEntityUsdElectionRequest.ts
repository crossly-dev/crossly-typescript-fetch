import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketEntityUsdElectionRequest {
  usdOnly: boolean;
}

export function UpdateVaultMarketEntityUsdElectionRequestFromJSON(json: any): UpdateVaultMarketEntityUsdElectionRequest {
  return UpdateVaultMarketEntityUsdElectionRequestFromJSONTyped(json, false);
}

export function UpdateVaultMarketEntityUsdElectionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketEntityUsdElectionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'usdOnly': json['usdOnly'],
  };
}

export function UpdateVaultMarketEntityUsdElectionRequestToJSON(value?: UpdateVaultMarketEntityUsdElectionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'usdOnly': value.usdOnly,
  };
}

