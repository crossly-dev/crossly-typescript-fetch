import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowWebhookRotateResponseData {
  nodeId: string;
  /**
   * Shown once; never retrievable again.
   */
  url: string;
  /**
   * Present when a signing secret was requested; shown once.
   */
  secret?: string | null;
  rotatedAt: string;
}

export function CreateWorkflowWebhookRotateResponseDataFromJSON(json: any): CreateWorkflowWebhookRotateResponseData {
  return CreateWorkflowWebhookRotateResponseDataFromJSONTyped(json, false);
}

export function CreateWorkflowWebhookRotateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowWebhookRotateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodeId': json['nodeId'],
    'url': json['url'],
    'secret': !exists(json, 'secret') ? undefined : json['secret'],
    'rotatedAt': json['rotatedAt'],
  };
}

export function CreateWorkflowWebhookRotateResponseDataToJSON(value?: CreateWorkflowWebhookRotateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodeId': value.nodeId,
    'url': value.url,
    'secret': value.secret,
    'rotatedAt': value.rotatedAt,
  };
}

