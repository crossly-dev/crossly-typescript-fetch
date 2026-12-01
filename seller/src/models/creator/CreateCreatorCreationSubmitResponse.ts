import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorCreationSubmitResponseData,
  CreateCreatorCreationSubmitResponseDataFromJSON,
  CreateCreatorCreationSubmitResponseDataFromJSONTyped,
  CreateCreatorCreationSubmitResponseDataToJSON,
} from './CreateCreatorCreationSubmitResponseData.ts';

export interface CreateCreatorCreationSubmitResponse {
  data: CreateCreatorCreationSubmitResponseData;
}

export function CreateCreatorCreationSubmitResponseFromJSON(json: any): CreateCreatorCreationSubmitResponse {
  return CreateCreatorCreationSubmitResponseFromJSONTyped(json, false);
}

export function CreateCreatorCreationSubmitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCreationSubmitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCreatorCreationSubmitResponseDataFromJSON(json['data']),
  };
}

export function CreateCreatorCreationSubmitResponseToJSON(value?: CreateCreatorCreationSubmitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorCreationSubmitResponseDataToJSON(value.data),
  };
}

