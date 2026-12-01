import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowWebhookRotateResponseData,
  CreateWorkflowWebhookRotateResponseDataFromJSON,
  CreateWorkflowWebhookRotateResponseDataFromJSONTyped,
  CreateWorkflowWebhookRotateResponseDataToJSON,
} from './CreateWorkflowWebhookRotateResponseData.ts';

export interface CreateWorkflowWebhookRotateResponse {
  data: CreateWorkflowWebhookRotateResponseData;
}

export function CreateWorkflowWebhookRotateResponseFromJSON(json: any): CreateWorkflowWebhookRotateResponse {
  return CreateWorkflowWebhookRotateResponseFromJSONTyped(json, false);
}

export function CreateWorkflowWebhookRotateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowWebhookRotateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowWebhookRotateResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowWebhookRotateResponseToJSON(value?: CreateWorkflowWebhookRotateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowWebhookRotateResponseDataToJSON(value.data),
  };
}

