import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetAdmissionResponseData,
  GetSpatialStreetAdmissionResponseDataFromJSON,
  GetSpatialStreetAdmissionResponseDataFromJSONTyped,
  GetSpatialStreetAdmissionResponseDataToJSON,
} from './GetSpatialStreetAdmissionResponseData.ts';

export interface GetSpatialStreetAdmissionResponse {
  data: GetSpatialStreetAdmissionResponseData;
}

export function GetSpatialStreetAdmissionResponseFromJSON(json: any): GetSpatialStreetAdmissionResponse {
  return GetSpatialStreetAdmissionResponseFromJSONTyped(json, false);
}

export function GetSpatialStreetAdmissionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetAdmissionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialStreetAdmissionResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialStreetAdmissionResponseToJSON(value?: GetSpatialStreetAdmissionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialStreetAdmissionResponseDataToJSON(value.data),
  };
}

