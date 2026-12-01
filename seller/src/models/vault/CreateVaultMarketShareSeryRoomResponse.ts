import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryRoomResponse {
  id: string;
  alias: string;
  body: string;
  mine: boolean;
  at: string;
}

export function CreateVaultMarketShareSeryRoomResponseFromJSON(json: any): CreateVaultMarketShareSeryRoomResponse {
  return CreateVaultMarketShareSeryRoomResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryRoomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryRoomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'alias': json['alias'],
    'body': json['body'],
    'mine': json['mine'],
    'at': json['at'],
  };
}

export function CreateVaultMarketShareSeryRoomResponseToJSON(value?: CreateVaultMarketShareSeryRoomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'alias': value.alias,
    'body': value.body,
    'mine': value.mine,
    'at': value.at,
  };
}

