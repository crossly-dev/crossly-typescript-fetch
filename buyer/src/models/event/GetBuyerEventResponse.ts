import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerEventResponseData,
  GetBuyerEventResponseDataFromJSON,
  GetBuyerEventResponseDataFromJSONTyped,
  GetBuyerEventResponseDataToJSON,
} from './GetBuyerEventResponseData.ts';

export interface GetBuyerEventResponse {
  data: GetBuyerEventResponseData;
}

export function GetBuyerEventResponseFromJSON(json: any): GetBuyerEventResponse {
  return GetBuyerEventResponseFromJSONTyped(json, false);
}

export function GetBuyerEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerEventResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerEventResponseToJSON(value?: GetBuyerEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerEventResponseDataToJSON(value.data),
  };
}

