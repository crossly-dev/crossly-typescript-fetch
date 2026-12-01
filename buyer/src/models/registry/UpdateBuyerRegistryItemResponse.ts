import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBuyerRegistryItemResponseData,
  UpdateBuyerRegistryItemResponseDataFromJSON,
  UpdateBuyerRegistryItemResponseDataFromJSONTyped,
  UpdateBuyerRegistryItemResponseDataToJSON,
} from './UpdateBuyerRegistryItemResponseData.ts';

export interface UpdateBuyerRegistryItemResponse {
  data: UpdateBuyerRegistryItemResponseData;
}

export function UpdateBuyerRegistryItemResponseFromJSON(json: any): UpdateBuyerRegistryItemResponse {
  return UpdateBuyerRegistryItemResponseFromJSONTyped(json, false);
}

export function UpdateBuyerRegistryItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerRegistryItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateBuyerRegistryItemResponseDataFromJSON(json['data']),
  };
}

export function UpdateBuyerRegistryItemResponseToJSON(value?: UpdateBuyerRegistryItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateBuyerRegistryItemResponseDataToJSON(value.data),
  };
}

