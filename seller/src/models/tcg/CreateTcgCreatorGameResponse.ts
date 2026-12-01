import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgCreatorGameResponseData,
  CreateTcgCreatorGameResponseDataFromJSON,
  CreateTcgCreatorGameResponseDataFromJSONTyped,
  CreateTcgCreatorGameResponseDataToJSON,
} from './CreateTcgCreatorGameResponseData.ts';

export interface CreateTcgCreatorGameResponse {
  data: CreateTcgCreatorGameResponseData;
}

export function CreateTcgCreatorGameResponseFromJSON(json: any): CreateTcgCreatorGameResponse {
  return CreateTcgCreatorGameResponseFromJSONTyped(json, false);
}

export function CreateTcgCreatorGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGameResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTcgCreatorGameResponseDataFromJSON(json['data']),
  };
}

export function CreateTcgCreatorGameResponseToJSON(value?: CreateTcgCreatorGameResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTcgCreatorGameResponseDataToJSON(value.data),
  };
}

