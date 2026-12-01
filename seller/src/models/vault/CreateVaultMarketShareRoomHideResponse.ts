import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareRoomHideResponse {
  id: string;
  hidden: boolean;
}

export function CreateVaultMarketShareRoomHideResponseFromJSON(json: any): CreateVaultMarketShareRoomHideResponse {
  return CreateVaultMarketShareRoomHideResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketShareRoomHideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareRoomHideResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'hidden': json['hidden'],
  };
}

export function CreateVaultMarketShareRoomHideResponseToJSON(value?: CreateVaultMarketShareRoomHideResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'hidden': value.hidden,
  };
}

