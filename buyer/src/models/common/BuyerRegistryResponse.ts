import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerRegistryResponseData,
  BuyerRegistryResponseDataFromJSON,
  BuyerRegistryResponseDataFromJSONTyped,
  BuyerRegistryResponseDataToJSON,
} from './BuyerRegistryResponseData.ts';

export interface BuyerRegistryResponse {
  data: BuyerRegistryResponseData;
}

export function BuyerRegistryResponseFromJSON(json: any): BuyerRegistryResponse {
  return BuyerRegistryResponseFromJSONTyped(json, false);
}

export function BuyerRegistryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRegistryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': BuyerRegistryResponseDataFromJSON(json['data']),
  };
}

export function BuyerRegistryResponseToJSON(value?: BuyerRegistryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': BuyerRegistryResponseDataToJSON(value.data),
  };
}

