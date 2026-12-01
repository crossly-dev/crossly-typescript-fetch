import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryKitResponseData,
  GetInventoryKitResponseDataFromJSON,
  GetInventoryKitResponseDataFromJSONTyped,
  GetInventoryKitResponseDataToJSON,
} from './GetInventoryKitResponseData.ts';

export interface GetInventoryKitResponse {
  data: GetInventoryKitResponseData;
}

export function GetInventoryKitResponseFromJSON(json: any): GetInventoryKitResponse {
  return GetInventoryKitResponseFromJSONTyped(json, false);
}

export function GetInventoryKitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryKitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetInventoryKitResponseDataFromJSON(json['data']),
  };
}

export function GetInventoryKitResponseToJSON(value?: GetInventoryKitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetInventoryKitResponseDataToJSON(value.data),
  };
}

