import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionCoveredCallReleaseResponse {
  collateralId: string;
  status: string;
}

export function CreateVaultMarketOptionCoveredCallReleaseResponseFromJSON(json: any): CreateVaultMarketOptionCoveredCallReleaseResponse {
  return CreateVaultMarketOptionCoveredCallReleaseResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionCoveredCallReleaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionCoveredCallReleaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'collateralId': json['collateralId'],
    'status': json['status'],
  };
}

export function CreateVaultMarketOptionCoveredCallReleaseResponseToJSON(value?: CreateVaultMarketOptionCoveredCallReleaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'collateralId': value.collateralId,
    'status': value.status,
  };
}

