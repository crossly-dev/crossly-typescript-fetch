import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldJobResponseData,
  GetWorldJobResponseDataFromJSON,
  GetWorldJobResponseDataFromJSONTyped,
  GetWorldJobResponseDataToJSON,
} from './GetWorldJobResponseData.ts';

export interface GetWorldJobResponse {
  data: GetWorldJobResponseData;
}

export function GetWorldJobResponseFromJSON(json: any): GetWorldJobResponse {
  return GetWorldJobResponseFromJSONTyped(json, false);
}

export function GetWorldJobResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldJobResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldJobResponseDataFromJSON(json['data']),
  };
}

export function GetWorldJobResponseToJSON(value?: GetWorldJobResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldJobResponseDataToJSON(value.data),
  };
}

