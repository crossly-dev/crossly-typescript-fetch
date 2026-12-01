import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowExportResponseGraph,
  GetWorkflowExportResponseGraphFromJSON,
  GetWorkflowExportResponseGraphFromJSONTyped,
  GetWorkflowExportResponseGraphToJSON,
} from './GetWorkflowExportResponseGraph.ts';
import {
  ListWorkflowTemplatesItemSetup,
  ListWorkflowTemplatesItemSetupFromJSON,
  ListWorkflowTemplatesItemSetupFromJSONTyped,
  ListWorkflowTemplatesItemSetupToJSON,
} from './ListWorkflowTemplatesItemSetup.ts';

export interface ListWorkflowTemplatesItem {
  id: string;
  name: string;
  description: string;
  /**
   * Picker category, e.g. "Sales & markdowns", "Offers", "Shipping", "Poshmark growth".
   */
  category: string;
  tags: Array<string>;
  graph: GetWorkflowExportResponseGraph;
  /**
   * Params the "use template" dialog asks for: `nodeId.paramKey`.
   */
  setup?: Array<ListWorkflowTemplatesItemSetup> | null;
}

export function ListWorkflowTemplatesItemFromJSON(json: any): ListWorkflowTemplatesItem {
  return ListWorkflowTemplatesItemFromJSONTyped(json, false);
}

export function ListWorkflowTemplatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowTemplatesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': json['description'],
    'category': json['category'],
    'tags': json['tags'],
    'graph': GetWorkflowExportResponseGraphFromJSON(json['graph']),
    'setup': !exists(json, 'setup') ? undefined : (json['setup'] === null ? null : (json['setup'] as Array<any>).map(ListWorkflowTemplatesItemSetupFromJSON)),
  };
}

export function ListWorkflowTemplatesItemToJSON(value?: ListWorkflowTemplatesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'category': value.category,
    'tags': value.tags,
    'graph': GetWorkflowExportResponseGraphToJSON(value.graph),
    'setup': value.setup === undefined ? undefined : (value.setup === null ? null : (value.setup as Array<any>).map(ListWorkflowTemplatesItemSetupToJSON)),
  };
}

