import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialAuctionPublicResponseData,
  GetSpatialAuctionPublicResponseDataFromJSON,
  GetSpatialAuctionPublicResponseDataFromJSONTyped,
  GetSpatialAuctionPublicResponseDataToJSON,
} from './GetSpatialAuctionPublicResponseData.ts';

export interface GetSpatialAuctionPublicResponse {
  data: GetSpatialAuctionPublicResponseData;
}

export function GetSpatialAuctionPublicResponseFromJSON(json: any): GetSpatialAuctionPublicResponse {
  return GetSpatialAuctionPublicResponseFromJSONTyped(json, false);
}

export function GetSpatialAuctionPublicResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAuctionPublicResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialAuctionPublicResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialAuctionPublicResponseToJSON(value?: GetSpatialAuctionPublicResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialAuctionPublicResponseDataToJSON(value.data),
  };
}

