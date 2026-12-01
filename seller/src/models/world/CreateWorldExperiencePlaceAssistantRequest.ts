import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceAssistantRequestHistory,
  CreateWorldExperiencePlaceAssistantRequestHistoryFromJSON,
  CreateWorldExperiencePlaceAssistantRequestHistoryFromJSONTyped,
  CreateWorldExperiencePlaceAssistantRequestHistoryToJSON,
} from './CreateWorldExperiencePlaceAssistantRequestHistory.ts';

export interface CreateWorldExperiencePlaceAssistantRequest {
  mode?: CreateWorldExperiencePlaceAssistantRequestModeEnum;
  question?: string;
  scriptPath?: string;
  scriptSource?: string;
  error?: string;
  selection?: Array<string>;
  history?: Array<CreateWorldExperiencePlaceAssistantRequestHistory>;
  project?: any | null;
  useOwnKey?: boolean;
}

export enum CreateWorldExperiencePlaceAssistantRequestModeEnum {
  Edit = 'edit',
  Explain = 'explain',
  Build = 'build'
}

export function CreateWorldExperiencePlaceAssistantRequestFromJSON(json: any): CreateWorldExperiencePlaceAssistantRequest {
  return CreateWorldExperiencePlaceAssistantRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'question': !exists(json, 'question') ? undefined : json['question'],
    'scriptPath': !exists(json, 'scriptPath') ? undefined : json['scriptPath'],
    'scriptSource': !exists(json, 'scriptSource') ? undefined : json['scriptSource'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'selection': !exists(json, 'selection') ? undefined : json['selection'],
    'history': !exists(json, 'history') ? undefined : ((json['history'] as Array<any>).map(CreateWorldExperiencePlaceAssistantRequestHistoryFromJSON)),
    'project': !exists(json, 'project') ? undefined : json['project'],
    'useOwnKey': !exists(json, 'useOwnKey') ? undefined : json['useOwnKey'],
  };
}

export function CreateWorldExperiencePlaceAssistantRequestToJSON(value?: CreateWorldExperiencePlaceAssistantRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'question': value.question,
    'scriptPath': value.scriptPath,
    'scriptSource': value.scriptSource,
    'error': value.error,
    'selection': value.selection,
    'history': value.history === undefined ? undefined : ((value.history as Array<any>).map(CreateWorldExperiencePlaceAssistantRequestHistoryToJSON)),
    'project': value.project,
    'useOwnKey': value.useOwnKey,
  };
}

