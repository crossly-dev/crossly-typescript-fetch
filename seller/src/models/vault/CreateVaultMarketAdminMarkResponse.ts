import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketAdminMarkResponse {
  uploaded: number;
}

export function CreateVaultMarketAdminMarkResponseFromJSON(json: any): CreateVaultMarketAdminMarkResponse {
  return CreateVaultMarketAdminMarkResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketAdminMarkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAdminMarkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'uploaded': json['uploaded'],
  };
}

export function CreateVaultMarketAdminMarkResponseToJSON(value?: CreateVaultMarketAdminMarkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'uploaded': value.uploaded,
  };
}

