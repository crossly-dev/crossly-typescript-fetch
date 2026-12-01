import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleTermPreviewResponseData,
  GetWholesaleTermPreviewResponseDataFromJSON,
  GetWholesaleTermPreviewResponseDataFromJSONTyped,
  GetWholesaleTermPreviewResponseDataToJSON,
} from './GetWholesaleTermPreviewResponseData.ts';

export interface GetWholesaleTermPreviewResponse {
  data: GetWholesaleTermPreviewResponseData;
}

export function GetWholesaleTermPreviewResponseFromJSON(json: any): GetWholesaleTermPreviewResponse {
  return GetWholesaleTermPreviewResponseFromJSONTyped(json, false);
}

export function GetWholesaleTermPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleTermPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWholesaleTermPreviewResponseDataFromJSON(json['data']),
  };
}

export function GetWholesaleTermPreviewResponseToJSON(value?: GetWholesaleTermPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWholesaleTermPreviewResponseDataToJSON(value.data),
  };
}

