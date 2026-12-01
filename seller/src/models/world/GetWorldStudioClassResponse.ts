import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStudioClassResponseData,
  GetWorldStudioClassResponseDataFromJSON,
  GetWorldStudioClassResponseDataFromJSONTyped,
  GetWorldStudioClassResponseDataToJSON,
} from './GetWorldStudioClassResponseData.ts';

export interface GetWorldStudioClassResponse {
  data: GetWorldStudioClassResponseData;
}

export function GetWorldStudioClassResponseFromJSON(json: any): GetWorldStudioClassResponse {
  return GetWorldStudioClassResponseFromJSONTyped(json, false);
}

export function GetWorldStudioClassResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStudioClassResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldStudioClassResponseDataFromJSON(json['data']),
  };
}

export function GetWorldStudioClassResponseToJSON(value?: GetWorldStudioClassResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldStudioClassResponseDataToJSON(value.data),
  };
}

