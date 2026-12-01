import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldShelfResponseData {
  roomSlug: string;
  roomName: string;
  itemId: string;
}

export function GetWorldShelfResponseDataFromJSON(json: any): GetWorldShelfResponseData {
  return GetWorldShelfResponseDataFromJSONTyped(json, false);
}

export function GetWorldShelfResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldShelfResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'roomSlug': json['roomSlug'],
    'roomName': json['roomName'],
    'itemId': json['itemId'],
  };
}

export function GetWorldShelfResponseDataToJSON(value?: GetWorldShelfResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'roomSlug': value.roomSlug,
    'roomName': value.roomName,
    'itemId': value.itemId,
  };
}

