import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketTodDesignationResponse {
  vaultItemId: string;
  beneficiaryId?: string | null;
}

export function UpdateVaultMarketTodDesignationResponseFromJSON(json: any): UpdateVaultMarketTodDesignationResponse {
  return UpdateVaultMarketTodDesignationResponseFromJSONTyped(json, false);
}

export function UpdateVaultMarketTodDesignationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketTodDesignationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'beneficiaryId': !exists(json, 'beneficiaryId') ? undefined : json['beneficiaryId'],
  };
}

export function UpdateVaultMarketTodDesignationResponseToJSON(value?: UpdateVaultMarketTodDesignationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'beneficiaryId': value.beneficiaryId,
  };
}

