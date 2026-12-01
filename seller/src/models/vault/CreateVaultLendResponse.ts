import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultLendResponse {
  lendEnabled: boolean;
  minAprBps?: number | null;
}

export function CreateVaultLendResponseFromJSON(json: any): CreateVaultLendResponse {
  return CreateVaultLendResponseFromJSONTyped(json, false);
}

export function CreateVaultLendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultLendResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lendEnabled': json['lendEnabled'],
    'minAprBps': !exists(json, 'minAprBps') ? undefined : json['minAprBps'],
  };
}

export function CreateVaultLendResponseToJSON(value?: CreateVaultLendResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lendEnabled': value.lendEnabled,
    'minAprBps': value.minAprBps,
  };
}

