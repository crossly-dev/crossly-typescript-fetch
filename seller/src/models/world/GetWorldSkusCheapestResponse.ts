import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldSkusCheapestResponseData,
  GetWorldSkusCheapestResponseDataFromJSON,
  GetWorldSkusCheapestResponseDataFromJSONTyped,
  GetWorldSkusCheapestResponseDataToJSON,
} from './GetWorldSkusCheapestResponseData.ts';

export interface GetWorldSkusCheapestResponse {
  data?: GetWorldSkusCheapestResponseData | null;
}

export function GetWorldSkusCheapestResponseFromJSON(json: any): GetWorldSkusCheapestResponse {
  return GetWorldSkusCheapestResponseFromJSONTyped(json, false);
}

export function GetWorldSkusCheapestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSkusCheapestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetWorldSkusCheapestResponseDataFromJSON(json['data']),
  };
}

export function GetWorldSkusCheapestResponseToJSON(value?: GetWorldSkusCheapestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldSkusCheapestResponseDataToJSON(value.data),
  };
}

