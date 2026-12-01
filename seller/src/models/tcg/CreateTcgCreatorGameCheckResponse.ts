import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgCreatorGameCheckResponseData,
  CreateTcgCreatorGameCheckResponseDataFromJSON,
  CreateTcgCreatorGameCheckResponseDataFromJSONTyped,
  CreateTcgCreatorGameCheckResponseDataToJSON,
} from './CreateTcgCreatorGameCheckResponseData.ts';

export interface CreateTcgCreatorGameCheckResponse {
  data: CreateTcgCreatorGameCheckResponseData;
}

export function CreateTcgCreatorGameCheckResponseFromJSON(json: any): CreateTcgCreatorGameCheckResponse {
  return CreateTcgCreatorGameCheckResponseFromJSONTyped(json, false);
}

export function CreateTcgCreatorGameCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGameCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTcgCreatorGameCheckResponseDataFromJSON(json['data']),
  };
}

export function CreateTcgCreatorGameCheckResponseToJSON(value?: CreateTcgCreatorGameCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTcgCreatorGameCheckResponseDataToJSON(value.data),
  };
}

