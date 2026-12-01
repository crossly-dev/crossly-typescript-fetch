import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialPropertyLeaseRentResponseData,
  CreateSpatialPropertyLeaseRentResponseDataFromJSON,
  CreateSpatialPropertyLeaseRentResponseDataFromJSONTyped,
  CreateSpatialPropertyLeaseRentResponseDataToJSON,
} from './CreateSpatialPropertyLeaseRentResponseData.ts';

export interface CreateSpatialPropertyLeaseRentResponse {
  data: CreateSpatialPropertyLeaseRentResponseData;
}

export function CreateSpatialPropertyLeaseRentResponseFromJSON(json: any): CreateSpatialPropertyLeaseRentResponse {
  return CreateSpatialPropertyLeaseRentResponseFromJSONTyped(json, false);
}

export function CreateSpatialPropertyLeaseRentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyLeaseRentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialPropertyLeaseRentResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialPropertyLeaseRentResponseToJSON(value?: CreateSpatialPropertyLeaseRentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialPropertyLeaseRentResponseDataToJSON(value.data),
  };
}

