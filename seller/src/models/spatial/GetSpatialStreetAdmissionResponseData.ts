import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetAdmissionResponseDataToDecide,
  GetSpatialStreetAdmissionResponseDataToDecideFromJSON,
  GetSpatialStreetAdmissionResponseDataToDecideFromJSONTyped,
  GetSpatialStreetAdmissionResponseDataToDecideToJSON,
} from './GetSpatialStreetAdmissionResponseDataToDecide.ts';

export interface GetSpatialStreetAdmissionResponseData {
  toDecide: Array<GetSpatialStreetAdmissionResponseDataToDecide>;
  sent: Array<GetSpatialStreetAdmissionResponseDataToDecide>;
}

export function GetSpatialStreetAdmissionResponseDataFromJSON(json: any): GetSpatialStreetAdmissionResponseData {
  return GetSpatialStreetAdmissionResponseDataFromJSONTyped(json, false);
}

export function GetSpatialStreetAdmissionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetAdmissionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'toDecide': ((json['toDecide'] as Array<any>).map(GetSpatialStreetAdmissionResponseDataToDecideFromJSON)),
    'sent': ((json['sent'] as Array<any>).map(GetSpatialStreetAdmissionResponseDataToDecideFromJSON)),
  };
}

export function GetSpatialStreetAdmissionResponseDataToJSON(value?: GetSpatialStreetAdmissionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'toDecide': ((value.toDecide as Array<any>).map(GetSpatialStreetAdmissionResponseDataToDecideToJSON)),
    'sent': ((value.sent as Array<any>).map(GetSpatialStreetAdmissionResponseDataToDecideToJSON)),
  };
}

