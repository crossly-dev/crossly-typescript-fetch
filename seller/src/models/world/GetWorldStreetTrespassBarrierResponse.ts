import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStreetTrespassBarrierResponseData,
  GetWorldStreetTrespassBarrierResponseDataFromJSON,
  GetWorldStreetTrespassBarrierResponseDataFromJSONTyped,
  GetWorldStreetTrespassBarrierResponseDataToJSON,
} from './GetWorldStreetTrespassBarrierResponseData.ts';

export interface GetWorldStreetTrespassBarrierResponse {
  data: GetWorldStreetTrespassBarrierResponseData;
}

export function GetWorldStreetTrespassBarrierResponseFromJSON(json: any): GetWorldStreetTrespassBarrierResponse {
  return GetWorldStreetTrespassBarrierResponseFromJSONTyped(json, false);
}

export function GetWorldStreetTrespassBarrierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetTrespassBarrierResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldStreetTrespassBarrierResponseDataFromJSON(json['data']),
  };
}

export function GetWorldStreetTrespassBarrierResponseToJSON(value?: GetWorldStreetTrespassBarrierResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldStreetTrespassBarrierResponseDataToJSON(value.data),
  };
}

