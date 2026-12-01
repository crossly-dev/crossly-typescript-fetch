import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowExportResponseGraphEdges,
  GetWorkflowExportResponseGraphEdgesFromJSON,
  GetWorkflowExportResponseGraphEdgesFromJSONTyped,
  GetWorkflowExportResponseGraphEdgesToJSON,
} from './GetWorkflowExportResponseGraphEdges.ts';
import {
  GetWorkflowExportResponseGraphNodes,
  GetWorkflowExportResponseGraphNodesFromJSON,
  GetWorkflowExportResponseGraphNodesFromJSONTyped,
  GetWorkflowExportResponseGraphNodesToJSON,
} from './GetWorkflowExportResponseGraphNodes.ts';
import {
  GetWorkflowExportResponseGraphNotes,
  GetWorkflowExportResponseGraphNotesFromJSON,
  GetWorkflowExportResponseGraphNotesFromJSONTyped,
  GetWorkflowExportResponseGraphNotesToJSON,
} from './GetWorkflowExportResponseGraphNotes.ts';
import {
  GetWorkflowExportResponseGraphSettings,
  GetWorkflowExportResponseGraphSettingsFromJSON,
  GetWorkflowExportResponseGraphSettingsFromJSONTyped,
  GetWorkflowExportResponseGraphSettingsToJSON,
} from './GetWorkflowExportResponseGraphSettings.ts';

export interface GetWorkflowExportResponseGraph {
  version: number;
  nodes: Array<GetWorkflowExportResponseGraphNodes>;
  edges: Array<GetWorkflowExportResponseGraphEdges>;
  /**
   * Canvas-only sticky notes.
   */
  notes?: Array<GetWorkflowExportResponseGraphNotes> | null;
  settings?: GetWorkflowExportResponseGraphSettings | null;
}

export function GetWorkflowExportResponseGraphFromJSON(json: any): GetWorkflowExportResponseGraph {
  return GetWorkflowExportResponseGraphFromJSONTyped(json, false);
}

export function GetWorkflowExportResponseGraphFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowExportResponseGraph {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'nodes': ((json['nodes'] as Array<any>).map(GetWorkflowExportResponseGraphNodesFromJSON)),
    'edges': ((json['edges'] as Array<any>).map(GetWorkflowExportResponseGraphEdgesFromJSON)),
    'notes': !exists(json, 'notes') ? undefined : (json['notes'] === null ? null : (json['notes'] as Array<any>).map(GetWorkflowExportResponseGraphNotesFromJSON)),
    'settings': !exists(json, 'settings') ? undefined : GetWorkflowExportResponseGraphSettingsFromJSON(json['settings']),
  };
}

export function GetWorkflowExportResponseGraphToJSON(value?: GetWorkflowExportResponseGraph | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'nodes': ((value.nodes as Array<any>).map(GetWorkflowExportResponseGraphNodesToJSON)),
    'edges': ((value.edges as Array<any>).map(GetWorkflowExportResponseGraphEdgesToJSON)),
    'notes': value.notes === undefined ? undefined : (value.notes === null ? null : (value.notes as Array<any>).map(GetWorkflowExportResponseGraphNotesToJSON)),
    'settings': GetWorkflowExportResponseGraphSettingsToJSON(value.settings),
  };
}

