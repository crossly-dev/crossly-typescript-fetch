import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialStreetClaimResponseData,
  CreateSpatialStreetClaimResponseDataFromJSON,
  CreateSpatialStreetClaimResponseDataFromJSONTyped,
  CreateSpatialStreetClaimResponseDataToJSON,
} from './CreateSpatialStreetClaimResponseData.ts';

export interface CreateSpatialStreetClaimResponse {
  data: CreateSpatialStreetClaimResponseData;
}

export function CreateSpatialStreetClaimResponseFromJSON(json: any): CreateSpatialStreetClaimResponse {
  return CreateSpatialStreetClaimResponseFromJSONTyped(json, false);
}

export function CreateSpatialStreetClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetClaimResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialStreetClaimResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialStreetClaimResponseToJSON(value?: CreateSpatialStreetClaimResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialStreetClaimResponseDataToJSON(value.data),
  };
}

