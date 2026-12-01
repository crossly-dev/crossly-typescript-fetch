import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingIssueFixResponseData,
  CreateListingIssueFixResponseDataFromJSON,
  CreateListingIssueFixResponseDataFromJSONTyped,
  CreateListingIssueFixResponseDataToJSON,
} from './CreateListingIssueFixResponseData.ts';

export interface CreateListingIssueFixResponse {
  data: CreateListingIssueFixResponseData;
}

export function CreateListingIssueFixResponseFromJSON(json: any): CreateListingIssueFixResponse {
  return CreateListingIssueFixResponseFromJSONTyped(json, false);
}

export function CreateListingIssueFixResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingIssueFixResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingIssueFixResponseDataFromJSON(json['data']),
  };
}

export function CreateListingIssueFixResponseToJSON(value?: CreateListingIssueFixResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingIssueFixResponseDataToJSON(value.data),
  };
}

