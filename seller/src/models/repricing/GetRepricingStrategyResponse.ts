import { exists, mapValues } from '../../runtime.ts';
import {
  GetRepricingStrategyResponseData,
  GetRepricingStrategyResponseDataFromJSON,
  GetRepricingStrategyResponseDataFromJSONTyped,
  GetRepricingStrategyResponseDataToJSON,
} from './GetRepricingStrategyResponseData.ts';

export interface GetRepricingStrategyResponse {
  data: GetRepricingStrategyResponseData;
}

export function GetRepricingStrategyResponseFromJSON(json: any): GetRepricingStrategyResponse {
  return GetRepricingStrategyResponseFromJSONTyped(json, false);
}

export function GetRepricingStrategyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRepricingStrategyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetRepricingStrategyResponseDataFromJSON(json['data']),
  };
}

export function GetRepricingStrategyResponseToJSON(value?: GetRepricingStrategyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetRepricingStrategyResponseDataToJSON(value.data),
  };
}

