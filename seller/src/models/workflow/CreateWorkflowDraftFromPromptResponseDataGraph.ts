import { exists } from '../../runtime.ts';
import { CreateWorkflowDraftFromPromptResponseDataGraphSettings, CreateWorkflowDraftFromPromptResponseDataGraphSettingsFromJSON, CreateWorkflowDraftFromPromptResponseDataGraphSettingsToJSON } from './CreateWorkflowDraftFromPromptResponseDataGraphSettings.ts';
export interface CreateWorkflowDraftFromPromptResponseDataGraph {
	version: number;
	nodes: Array<{ [key: string]: any; }>;
	edges: Array<{ [key: string]: any; }>;
	/** Canvas-only sticky notes. */
	notes?: Array<{ [key: string]: any; }> | null;
	settings?: CreateWorkflowDraftFromPromptResponseDataGraphSettings | null;
}
export function CreateWorkflowDraftFromPromptResponseDataGraphFromJSON(json: any): CreateWorkflowDraftFromPromptResponseDataGraph {
	return CreateWorkflowDraftFromPromptResponseDataGraphFromJSONTyped(json, false);
}
export function CreateWorkflowDraftFromPromptResponseDataGraphFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptResponseDataGraph {
	if (json == null) return json;
	return {
		'version': json['version'],
		'nodes': json['nodes'],
		'edges': json['edges'],
		'notes': json['notes'] ?? undefined,
		'settings': !exists(json, 'settings') ? undefined : CreateWorkflowDraftFromPromptResponseDataGraphSettingsFromJSON(json['settings']),
	};
}
export function CreateWorkflowDraftFromPromptResponseDataGraphToJSON(value?: CreateWorkflowDraftFromPromptResponseDataGraph | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'nodes': value.nodes,
		'edges': value.edges,
		'notes': value.notes,
		'settings': CreateWorkflowDraftFromPromptResponseDataGraphSettingsToJSON(value.settings),
	};
}
