import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgCreatorGamePackOpenResponseData,
  CreateTcgCreatorGamePackOpenResponseDataFromJSON,
  CreateTcgCreatorGamePackOpenResponseDataFromJSONTyped,
  CreateTcgCreatorGamePackOpenResponseDataToJSON,
} from './CreateTcgCreatorGamePackOpenResponseData.ts';

export interface CreateTcgCreatorGamePackOpenResponse {
  data: CreateTcgCreatorGamePackOpenResponseData;
}

export function CreateTcgCreatorGamePackOpenResponseFromJSON(json: any): CreateTcgCreatorGamePackOpenResponse {
  return CreateTcgCreatorGamePackOpenResponseFromJSONTyped(json, false);
}

export function CreateTcgCreatorGamePackOpenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGamePackOpenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTcgCreatorGamePackOpenResponseDataFromJSON(json['data']),
  };
}

export function CreateTcgCreatorGamePackOpenResponseToJSON(value?: CreateTcgCreatorGamePackOpenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTcgCreatorGamePackOpenResponseDataToJSON(value.data),
  };
}

