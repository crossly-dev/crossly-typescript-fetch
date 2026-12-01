import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgMatchActRequestAction,
  CreateTcgMatchActRequestActionFromJSON,
  CreateTcgMatchActRequestActionFromJSONTyped,
  CreateTcgMatchActRequestActionToJSON,
} from './CreateTcgMatchActRequestAction.ts';

export interface CreateTcgMatchActRequest {
  action: CreateTcgMatchActRequestAction;
}

export function CreateTcgMatchActRequestFromJSON(json: any): CreateTcgMatchActRequest {
  return CreateTcgMatchActRequestFromJSONTyped(json, false);
}

export function CreateTcgMatchActRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgMatchActRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': CreateTcgMatchActRequestActionFromJSON(json['action']),
  };
}

export function CreateTcgMatchActRequestToJSON(value?: CreateTcgMatchActRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': CreateTcgMatchActRequestActionToJSON(value.action),
  };
}

