import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxStakeTierResponseData,
  CreateCbxStakeTierResponseDataFromJSON,
  CreateCbxStakeTierResponseDataFromJSONTyped,
  CreateCbxStakeTierResponseDataToJSON,
} from './CreateCbxStakeTierResponseData.ts';

export interface CreateCbxStakeTierResponse {
  data: CreateCbxStakeTierResponseData;
}

export function CreateCbxStakeTierResponseFromJSON(json: any): CreateCbxStakeTierResponse {
  return CreateCbxStakeTierResponseFromJSONTyped(json, false);
}

export function CreateCbxStakeTierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxStakeTierResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxStakeTierResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxStakeTierResponseToJSON(value?: CreateCbxStakeTierResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxStakeTierResponseDataToJSON(value.data),
  };
}

