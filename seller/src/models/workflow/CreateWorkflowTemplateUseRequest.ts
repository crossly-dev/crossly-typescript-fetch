import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowTemplateUseRequest {
  /**
   * Values for the template setup fields, keyed "nodeId.paramKey".
   */
  setup?: { [key: string]: any; };
  /**
   * Name for the new workflow (default: the template name).
   */
  name?: string;
  /**
   * Activate right away when the graph validates.
   */
  activate?: boolean;
}

export function CreateWorkflowTemplateUseRequestFromJSON(json: any): CreateWorkflowTemplateUseRequest {
  return CreateWorkflowTemplateUseRequestFromJSONTyped(json, false);
}

export function CreateWorkflowTemplateUseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowTemplateUseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'setup': !exists(json, 'setup') ? undefined : json['setup'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'activate': !exists(json, 'activate') ? undefined : json['activate'],
  };
}

export function CreateWorkflowTemplateUseRequestToJSON(value?: CreateWorkflowTemplateUseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'setup': value.setup,
    'name': value.name,
    'activate': value.activate,
  };
}

