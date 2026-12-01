import { exists, mapValues } from '../../runtime.ts';
import {
  CreateIntegrationQuickbookStartResponseData,
  CreateIntegrationQuickbookStartResponseDataFromJSON,
  CreateIntegrationQuickbookStartResponseDataFromJSONTyped,
  CreateIntegrationQuickbookStartResponseDataToJSON,
} from './CreateIntegrationQuickbookStartResponseData.ts';

export interface CreateIntegrationQuickbookStartResponse {
  data: CreateIntegrationQuickbookStartResponseData;
}

export function CreateIntegrationQuickbookStartResponseFromJSON(json: any): CreateIntegrationQuickbookStartResponse {
  return CreateIntegrationQuickbookStartResponseFromJSONTyped(json, false);
}

export function CreateIntegrationQuickbookStartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateIntegrationQuickbookStartResponseDataFromJSON(json['data']),
  };
}

export function CreateIntegrationQuickbookStartResponseToJSON(value?: CreateIntegrationQuickbookStartResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateIntegrationQuickbookStartResponseDataToJSON(value.data),
  };
}

