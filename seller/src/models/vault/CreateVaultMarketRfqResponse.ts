import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketRfqResponse {
  id: string;
  expiresAt: string;
  invited: number;
}

export function CreateVaultMarketRfqResponseFromJSON(json: any): CreateVaultMarketRfqResponse {
  return CreateVaultMarketRfqResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketRfqResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketRfqResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'expiresAt': json['expiresAt'],
    'invited': json['invited'],
  };
}

export function CreateVaultMarketRfqResponseToJSON(value?: CreateVaultMarketRfqResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'expiresAt': value.expiresAt,
    'invited': value.invited,
  };
}

