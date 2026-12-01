import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateCosmCosmeticUnlockResponseData,
  UpdateCosmCosmeticUnlockResponseDataFromJSON,
  UpdateCosmCosmeticUnlockResponseDataFromJSONTyped,
  UpdateCosmCosmeticUnlockResponseDataToJSON,
} from './UpdateCosmCosmeticUnlockResponseData.ts';

export interface UpdateCosmCosmeticUnlockResponse {
  data: UpdateCosmCosmeticUnlockResponseData;
}

export function UpdateCosmCosmeticUnlockResponseFromJSON(json: any): UpdateCosmCosmeticUnlockResponse {
  return UpdateCosmCosmeticUnlockResponseFromJSONTyped(json, false);
}

export function UpdateCosmCosmeticUnlockResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmCosmeticUnlockResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateCosmCosmeticUnlockResponseDataFromJSON(json['data']),
  };
}

export function UpdateCosmCosmeticUnlockResponseToJSON(value?: UpdateCosmCosmeticUnlockResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateCosmCosmeticUnlockResponseDataToJSON(value.data),
  };
}

