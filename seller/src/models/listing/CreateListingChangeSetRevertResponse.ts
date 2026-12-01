import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingChangeSetRevertResponseData,
  CreateListingChangeSetRevertResponseDataFromJSON,
  CreateListingChangeSetRevertResponseDataFromJSONTyped,
  CreateListingChangeSetRevertResponseDataToJSON,
} from './CreateListingChangeSetRevertResponseData.ts';

export interface CreateListingChangeSetRevertResponse {
  data: CreateListingChangeSetRevertResponseData;
}

export function CreateListingChangeSetRevertResponseFromJSON(json: any): CreateListingChangeSetRevertResponse {
  return CreateListingChangeSetRevertResponseFromJSONTyped(json, false);
}

export function CreateListingChangeSetRevertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingChangeSetRevertResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingChangeSetRevertResponseDataFromJSON(json['data']),
  };
}

export function CreateListingChangeSetRevertResponseToJSON(value?: CreateListingChangeSetRevertResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingChangeSetRevertResponseDataToJSON(value.data),
  };
}

