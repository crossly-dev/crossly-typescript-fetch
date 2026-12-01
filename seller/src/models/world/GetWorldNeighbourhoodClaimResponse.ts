import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldNeighbourhoodClaimResponseData,
  GetWorldNeighbourhoodClaimResponseDataFromJSON,
  GetWorldNeighbourhoodClaimResponseDataFromJSONTyped,
  GetWorldNeighbourhoodClaimResponseDataToJSON,
} from './GetWorldNeighbourhoodClaimResponseData.ts';

export interface GetWorldNeighbourhoodClaimResponse {
  data: GetWorldNeighbourhoodClaimResponseData;
}

export function GetWorldNeighbourhoodClaimResponseFromJSON(json: any): GetWorldNeighbourhoodClaimResponse {
  return GetWorldNeighbourhoodClaimResponseFromJSONTyped(json, false);
}

export function GetWorldNeighbourhoodClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldNeighbourhoodClaimResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldNeighbourhoodClaimResponseDataFromJSON(json['data']),
  };
}

export function GetWorldNeighbourhoodClaimResponseToJSON(value?: GetWorldNeighbourhoodClaimResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldNeighbourhoodClaimResponseDataToJSON(value.data),
  };
}

