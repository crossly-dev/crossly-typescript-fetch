import { exists, mapValues } from '../../runtime.ts';
import {
  SpatialStreetAdmissionResponseData,
  SpatialStreetAdmissionResponseDataFromJSON,
  SpatialStreetAdmissionResponseDataFromJSONTyped,
  SpatialStreetAdmissionResponseDataToJSON,
} from './SpatialStreetAdmissionResponseData.ts';

export interface SpatialStreetAdmissionResponse {
  data: SpatialStreetAdmissionResponseData;
}

export function SpatialStreetAdmissionResponseFromJSON(json: any): SpatialStreetAdmissionResponse {
  return SpatialStreetAdmissionResponseFromJSONTyped(json, false);
}

export function SpatialStreetAdmissionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialStreetAdmissionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': SpatialStreetAdmissionResponseDataFromJSON(json['data']),
  };
}

export function SpatialStreetAdmissionResponseToJSON(value?: SpatialStreetAdmissionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': SpatialStreetAdmissionResponseDataToJSON(value.data),
  };
}

