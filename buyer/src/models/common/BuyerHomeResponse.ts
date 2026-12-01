import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerHomeResponseData,
  BuyerHomeResponseDataFromJSON,
  BuyerHomeResponseDataFromJSONTyped,
  BuyerHomeResponseDataToJSON,
} from './BuyerHomeResponseData.ts';

export interface BuyerHomeResponse {
  data: BuyerHomeResponseData;
}

export function BuyerHomeResponseFromJSON(json: any): BuyerHomeResponse {
  return BuyerHomeResponseFromJSONTyped(json, false);
}

export function BuyerHomeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': BuyerHomeResponseDataFromJSON(json['data']),
  };
}

export function BuyerHomeResponseToJSON(value?: BuyerHomeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': BuyerHomeResponseDataToJSON(value.data),
  };
}

