import { exists, mapValues } from '../../runtime.ts';
/**
 * The rendered request and the response: the custom webhook's (the seller's own endpoint) only.
 */
export interface CreateCrmIntegrationTestResponseDataLog {
  status: string;
  request?: string | null;
  response?: string | null;
}

export function CreateCrmIntegrationTestResponseDataLogFromJSON(json: any): CreateCrmIntegrationTestResponseDataLog {
  return CreateCrmIntegrationTestResponseDataLogFromJSONTyped(json, false);
}

export function CreateCrmIntegrationTestResponseDataLogFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationTestResponseDataLog {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'request': !exists(json, 'request') ? undefined : json['request'],
    'response': !exists(json, 'response') ? undefined : json['response'],
  };
}

export function CreateCrmIntegrationTestResponseDataLogToJSON(value?: CreateCrmIntegrationTestResponseDataLog | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'request': value.request,
    'response': value.response,
  };
}

