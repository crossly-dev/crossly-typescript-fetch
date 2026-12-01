import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPackFairnessResponseData,
  GetBuyerPackFairnessResponseDataFromJSON,
  GetBuyerPackFairnessResponseDataFromJSONTyped,
  GetBuyerPackFairnessResponseDataToJSON,
} from './GetBuyerPackFairnessResponseData.ts';

export interface GetBuyerPackFairnessResponse {
  data: GetBuyerPackFairnessResponseData;
}

export function GetBuyerPackFairnessResponseFromJSON(json: any): GetBuyerPackFairnessResponse {
  return GetBuyerPackFairnessResponseFromJSONTyped(json, false);
}

export function GetBuyerPackFairnessResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPackFairnessResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerPackFairnessResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerPackFairnessResponseToJSON(value?: GetBuyerPackFairnessResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerPackFairnessResponseDataToJSON(value.data),
  };
}

