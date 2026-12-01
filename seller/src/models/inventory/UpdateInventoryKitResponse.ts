import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateInventoryKitResponseData,
  UpdateInventoryKitResponseDataFromJSON,
  UpdateInventoryKitResponseDataFromJSONTyped,
  UpdateInventoryKitResponseDataToJSON,
} from './UpdateInventoryKitResponseData.ts';

export interface UpdateInventoryKitResponse {
  data: UpdateInventoryKitResponseData;
}

export function UpdateInventoryKitResponseFromJSON(json: any): UpdateInventoryKitResponse {
  return UpdateInventoryKitResponseFromJSONTyped(json, false);
}

export function UpdateInventoryKitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInventoryKitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateInventoryKitResponseDataFromJSON(json['data']),
  };
}

export function UpdateInventoryKitResponseToJSON(value?: UpdateInventoryKitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateInventoryKitResponseDataToJSON(value.data),
  };
}

