import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowDraftFromPromptResponseDataGraphSettings,
  CreateWorkflowDraftFromPromptResponseDataGraphSettingsFromJSON,
  CreateWorkflowDraftFromPromptResponseDataGraphSettingsFromJSONTyped,
  CreateWorkflowDraftFromPromptResponseDataGraphSettingsToJSON,
} from './CreateWorkflowDraftFromPromptResponseDataGraphSettings.ts';

export interface CreateWorkflowDraftFromPromptResponseDataGraph {
  version: number;
  nodes: Array<{ [key: string]: any; }>;
  edges: Array<{ [key: string]: any; }>;
  /**
   * Canvas-only sticky notes.
   */
  notes?: Array<{ [key: string]: any; }> | null;
  settings?: CreateWorkflowDraftFromPromptResponseDataGraphSettings | null;
}

export function CreateWorkflowDraftFromPromptResponseDataGraphFromJSON(json: any): CreateWorkflowDraftFromPromptResponseDataGraph {
  return CreateWorkflowDraftFromPromptResponseDataGraphFromJSONTyped(json, false);
}

export function CreateWorkflowDraftFromPromptResponseDataGraphFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptResponseDataGraph {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'nodes': json['nodes'],
    'edges': json['edges'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'settings': !exists(json, 'settings') ? undefined : CreateWorkflowDraftFromPromptResponseDataGraphSettingsFromJSON(json['settings']),
  };
}

export function CreateWorkflowDraftFromPromptResponseDataGraphToJSON(value?: CreateWorkflowDraftFromPromptResponseDataGraph | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'nodes': value.nodes,
    'edges': value.edges,
    'notes': value.notes,
    'settings': CreateWorkflowDraftFromPromptResponseDataGraphSettingsToJSON(value.settings),
  };
}

