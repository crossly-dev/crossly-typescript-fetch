import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldCollaborationDeclineResponseData,
  CreateWorldCollaborationDeclineResponseDataFromJSON,
  CreateWorldCollaborationDeclineResponseDataFromJSONTyped,
  CreateWorldCollaborationDeclineResponseDataToJSON,
} from './CreateWorldCollaborationDeclineResponseData.ts';

export interface CreateWorldCollaborationDeclineResponse {
  data: CreateWorldCollaborationDeclineResponseData;
}

export function CreateWorldCollaborationDeclineResponseFromJSON(json: any): CreateWorldCollaborationDeclineResponse {
  return CreateWorldCollaborationDeclineResponseFromJSONTyped(json, false);
}

export function CreateWorldCollaborationDeclineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCollaborationDeclineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldCollaborationDeclineResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldCollaborationDeclineResponseToJSON(value?: CreateWorldCollaborationDeclineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldCollaborationDeclineResponseDataToJSON(value.data),
  };
}

