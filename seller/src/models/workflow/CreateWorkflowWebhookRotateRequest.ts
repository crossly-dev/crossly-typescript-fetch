import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowWebhookRotateRequest {
  /**
   * Also issue an HMAC signing secret for the calls.
   */
  withSecret?: boolean;
}

export function CreateWorkflowWebhookRotateRequestFromJSON(json: any): CreateWorkflowWebhookRotateRequest {
  return CreateWorkflowWebhookRotateRequestFromJSONTyped(json, false);
}

export function CreateWorkflowWebhookRotateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowWebhookRotateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'withSecret': !exists(json, 'withSecret') ? undefined : json['withSecret'],
  };
}

export function CreateWorkflowWebhookRotateRequestToJSON(value?: CreateWorkflowWebhookRotateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'withSecret': value.withSecret,
  };
}

