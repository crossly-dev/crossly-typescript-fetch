import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketJointCloseResponse {
  status: string;
  unitsReturned: number;
}

export function CreateVaultMarketJointCloseResponseFromJSON(json: any): CreateVaultMarketJointCloseResponse {
  return CreateVaultMarketJointCloseResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketJointCloseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointCloseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'unitsReturned': json['unitsReturned'],
  };
}

export function CreateVaultMarketJointCloseResponseToJSON(value?: CreateVaultMarketJointCloseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'unitsReturned': value.unitsReturned,
  };
}

