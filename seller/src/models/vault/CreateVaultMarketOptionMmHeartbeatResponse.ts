import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionMmHeartbeatResponse {
  quotes: number;
  at: string;
}

export function CreateVaultMarketOptionMmHeartbeatResponseFromJSON(json: any): CreateVaultMarketOptionMmHeartbeatResponse {
  return CreateVaultMarketOptionMmHeartbeatResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionMmHeartbeatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionMmHeartbeatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quotes': json['quotes'],
    'at': json['at'],
  };
}

export function CreateVaultMarketOptionMmHeartbeatResponseToJSON(value?: CreateVaultMarketOptionMmHeartbeatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quotes': value.quotes,
    'at': value.at,
  };
}

