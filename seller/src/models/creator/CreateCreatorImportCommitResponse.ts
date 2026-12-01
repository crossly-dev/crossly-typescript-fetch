import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorImportCommitResponseData,
  CreateCreatorImportCommitResponseDataFromJSON,
  CreateCreatorImportCommitResponseDataFromJSONTyped,
  CreateCreatorImportCommitResponseDataToJSON,
} from './CreateCreatorImportCommitResponseData.ts';

export interface CreateCreatorImportCommitResponse {
  data: CreateCreatorImportCommitResponseData;
}

export function CreateCreatorImportCommitResponseFromJSON(json: any): CreateCreatorImportCommitResponse {
  return CreateCreatorImportCommitResponseFromJSONTyped(json, false);
}

export function CreateCreatorImportCommitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorImportCommitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCreatorImportCommitResponseDataFromJSON(json['data']),
  };
}

export function CreateCreatorImportCommitResponseToJSON(value?: CreateCreatorImportCommitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCreatorImportCommitResponseDataToJSON(value.data),
  };
}

