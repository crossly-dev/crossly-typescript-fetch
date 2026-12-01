import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderEvidenceResponseData,
  GetOrderEvidenceResponseDataFromJSON,
  GetOrderEvidenceResponseDataFromJSONTyped,
  GetOrderEvidenceResponseDataToJSON,
} from './GetOrderEvidenceResponseData.ts';

export interface GetOrderEvidenceResponse {
  data: GetOrderEvidenceResponseData;
}

export function GetOrderEvidenceResponseFromJSON(json: any): GetOrderEvidenceResponse {
  return GetOrderEvidenceResponseFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetOrderEvidenceResponseDataFromJSON(json['data']),
  };
}

export function GetOrderEvidenceResponseToJSON(value?: GetOrderEvidenceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetOrderEvidenceResponseDataToJSON(value.data),
  };
}

