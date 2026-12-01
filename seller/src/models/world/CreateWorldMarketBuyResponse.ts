import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldMarketBuyResponseData,
  CreateWorldMarketBuyResponseDataFromJSON,
  CreateWorldMarketBuyResponseDataFromJSONTyped,
  CreateWorldMarketBuyResponseDataToJSON,
} from './CreateWorldMarketBuyResponseData.ts';

export interface CreateWorldMarketBuyResponse {
  data: CreateWorldMarketBuyResponseData;
}

export function CreateWorldMarketBuyResponseFromJSON(json: any): CreateWorldMarketBuyResponse {
  return CreateWorldMarketBuyResponseFromJSONTyped(json, false);
}

export function CreateWorldMarketBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketBuyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldMarketBuyResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldMarketBuyResponseToJSON(value?: CreateWorldMarketBuyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldMarketBuyResponseDataToJSON(value.data),
  };
}

