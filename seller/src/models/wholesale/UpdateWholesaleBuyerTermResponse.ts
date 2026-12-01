import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWholesaleBuyerTermResponseData,
  UpdateWholesaleBuyerTermResponseDataFromJSON,
  UpdateWholesaleBuyerTermResponseDataFromJSONTyped,
  UpdateWholesaleBuyerTermResponseDataToJSON,
} from './UpdateWholesaleBuyerTermResponseData.ts';

export interface UpdateWholesaleBuyerTermResponse {
  data: UpdateWholesaleBuyerTermResponseData;
}

export function UpdateWholesaleBuyerTermResponseFromJSON(json: any): UpdateWholesaleBuyerTermResponse {
  return UpdateWholesaleBuyerTermResponseFromJSONTyped(json, false);
}

export function UpdateWholesaleBuyerTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleBuyerTermResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWholesaleBuyerTermResponseDataFromJSON(json['data']),
  };
}

export function UpdateWholesaleBuyerTermResponseToJSON(value?: UpdateWholesaleBuyerTermResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWholesaleBuyerTermResponseDataToJSON(value.data),
  };
}

