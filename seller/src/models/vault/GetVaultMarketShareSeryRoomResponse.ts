import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketShareSeryRoomResponse,
  CreateVaultMarketShareSeryRoomResponseFromJSON,
  CreateVaultMarketShareSeryRoomResponseFromJSONTyped,
  CreateVaultMarketShareSeryRoomResponseToJSON,
} from './CreateVaultMarketShareSeryRoomResponse.ts';

export interface GetVaultMarketShareSeryRoomResponse {
  you: string;
  posts: Array<CreateVaultMarketShareSeryRoomResponse>;
}

export function GetVaultMarketShareSeryRoomResponseFromJSON(json: any): GetVaultMarketShareSeryRoomResponse {
  return GetVaultMarketShareSeryRoomResponseFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryRoomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryRoomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'you': json['you'],
    'posts': ((json['posts'] as Array<any>).map(CreateVaultMarketShareSeryRoomResponseFromJSON)),
  };
}

export function GetVaultMarketShareSeryRoomResponseToJSON(value?: GetVaultMarketShareSeryRoomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'you': value.you,
    'posts': ((value.posts as Array<any>).map(CreateVaultMarketShareSeryRoomResponseToJSON)),
  };
}

