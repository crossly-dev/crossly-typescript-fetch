import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialStreetOwnedUpkeepResponseData,
  CreateSpatialStreetOwnedUpkeepResponseDataFromJSON,
  CreateSpatialStreetOwnedUpkeepResponseDataFromJSONTyped,
  CreateSpatialStreetOwnedUpkeepResponseDataToJSON,
} from './CreateSpatialStreetOwnedUpkeepResponseData.ts';

export interface CreateSpatialStreetOwnedUpkeepResponse {
  data: CreateSpatialStreetOwnedUpkeepResponseData;
}

export function CreateSpatialStreetOwnedUpkeepResponseFromJSON(json: any): CreateSpatialStreetOwnedUpkeepResponse {
  return CreateSpatialStreetOwnedUpkeepResponseFromJSONTyped(json, false);
}

export function CreateSpatialStreetOwnedUpkeepResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetOwnedUpkeepResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialStreetOwnedUpkeepResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialStreetOwnedUpkeepResponseToJSON(value?: CreateSpatialStreetOwnedUpkeepResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialStreetOwnedUpkeepResponseDataToJSON(value.data),
  };
}

