import { exists, mapValues } from '../../runtime.ts';
export interface ListWorkflowVersionsItem {
  version: number;
  name: string;
  source: string;
  createdAt: string;
  nodeCount: number;
  current: boolean;
}

export function ListWorkflowVersionsItemFromJSON(json: any): ListWorkflowVersionsItem {
  return ListWorkflowVersionsItemFromJSONTyped(json, false);
}

export function ListWorkflowVersionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowVersionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'name': json['name'],
    'source': json['source'],
    'createdAt': json['createdAt'],
    'nodeCount': json['nodeCount'],
    'current': json['current'],
  };
}

export function ListWorkflowVersionsItemToJSON(value?: ListWorkflowVersionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'name': value.name,
    'source': value.source,
    'createdAt': value.createdAt,
    'nodeCount': value.nodeCount,
    'current': value.current,
  };
}

