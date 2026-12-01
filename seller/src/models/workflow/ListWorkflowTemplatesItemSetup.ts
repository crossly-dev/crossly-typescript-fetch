import { exists, mapValues } from '../../runtime.ts';
export interface ListWorkflowTemplatesItemSetup {
  nodeId: string;
  paramKey: string;
  label: string;
}

export function ListWorkflowTemplatesItemSetupFromJSON(json: any): ListWorkflowTemplatesItemSetup {
  return ListWorkflowTemplatesItemSetupFromJSONTyped(json, false);
}

export function ListWorkflowTemplatesItemSetupFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowTemplatesItemSetup {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodeId': json['nodeId'],
    'paramKey': json['paramKey'],
    'label': json['label'],
  };
}

export function ListWorkflowTemplatesItemSetupToJSON(value?: ListWorkflowTemplatesItemSetup | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodeId': value.nodeId,
    'paramKey': value.paramKey,
    'label': value.label,
  };
}

