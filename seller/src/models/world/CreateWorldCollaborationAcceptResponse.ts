import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldCollaborationsItem,
  ListWorldCollaborationsItemFromJSON,
  ListWorldCollaborationsItemFromJSONTyped,
  ListWorldCollaborationsItemToJSON,
} from './ListWorldCollaborationsItem.ts';

export interface CreateWorldCollaborationAcceptResponse {
  data: ListWorldCollaborationsItem;
}

export function CreateWorldCollaborationAcceptResponseFromJSON(json: any): CreateWorldCollaborationAcceptResponse {
  return CreateWorldCollaborationAcceptResponseFromJSONTyped(json, false);
}

export function CreateWorldCollaborationAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCollaborationAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldCollaborationsItemFromJSON(json['data']),
  };
}

export function CreateWorldCollaborationAcceptResponseToJSON(value?: CreateWorldCollaborationAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldCollaborationsItemToJSON(value.data),
  };
}

