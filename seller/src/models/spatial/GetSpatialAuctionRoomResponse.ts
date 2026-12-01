import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialAuctionRoomResponseData,
  GetSpatialAuctionRoomResponseDataFromJSON,
  GetSpatialAuctionRoomResponseDataFromJSONTyped,
  GetSpatialAuctionRoomResponseDataToJSON,
} from './GetSpatialAuctionRoomResponseData.ts';

export interface GetSpatialAuctionRoomResponse {
  data: GetSpatialAuctionRoomResponseData;
}

export function GetSpatialAuctionRoomResponseFromJSON(json: any): GetSpatialAuctionRoomResponse {
  return GetSpatialAuctionRoomResponseFromJSONTyped(json, false);
}

export function GetSpatialAuctionRoomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAuctionRoomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialAuctionRoomResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialAuctionRoomResponseToJSON(value?: GetSpatialAuctionRoomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialAuctionRoomResponseDataToJSON(value.data),
  };
}

