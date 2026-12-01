import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowRequest {
  /**
   * Where the graph comes from. Default blank.
   */
  from?: CreateWorkflowRequestFromEnum;
  /**
   * Workflow name.
   */
  name?: string;
  /**
   * Free-text description.
   */
  description?: string | null;
  /**
   * Tags for filtering.
   */
  tags?: Array<string>;
  /**
   * A WorkflowGraph: { version: 1, nodes: [{ id, type, name, params, position }], edges: [{ id, source, sourcePort, target, targetPort }], notes?, settings? }. Node types and their params come from GET /v1/workflows/catalog.
   */
  graph?: { [key: string]: any; };
  /**
   * from=blank: an IANA zone (America/New_York) for schedules, unless the graph names one. Default UTC.
   */
  timezone?: string;
  /**
   * from=template: the template id (GET /v1/workflows/templates). from=blank: optional, recorded as the template the graph was built from.
   */
  templateId?: string;
  /**
   * from=template: values for the template setup fields, keyed "nodeId.paramKey".
   */
  setup?: { [key: string]: any; };
  /**
   * from=template: activate right away when the graph validates.
   */
  activate?: boolean;
  /**
   * from=import: a crossly.workflow export document.
   */
  document?: { [key: string]: any; };
}

export enum CreateWorkflowRequestFromEnum {
  Blank = 'blank',
  Template = 'template',
  Import = 'import'
}

export function CreateWorkflowRequestFromJSON(json: any): CreateWorkflowRequest {
  return CreateWorkflowRequestFromJSONTyped(json, false);
}

export function CreateWorkflowRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': !exists(json, 'from') ? undefined : json['from'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'graph': !exists(json, 'graph') ? undefined : json['graph'],
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
    'setup': !exists(json, 'setup') ? undefined : json['setup'],
    'activate': !exists(json, 'activate') ? undefined : json['activate'],
    'document': !exists(json, 'document') ? undefined : json['document'],
  };
}

export function CreateWorkflowRequestToJSON(value?: CreateWorkflowRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'name': value.name,
    'description': value.description,
    'tags': value.tags,
    'graph': value.graph,
    'timezone': value.timezone,
    'templateId': value.templateId,
    'setup': value.setup,
    'activate': value.activate,
    'document': value.document,
  };
}

