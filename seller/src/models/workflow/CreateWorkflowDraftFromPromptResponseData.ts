import { CreateWorkflowDraftFromPromptResponseDataAi, CreateWorkflowDraftFromPromptResponseDataAiFromJSON, CreateWorkflowDraftFromPromptResponseDataAiToJSON } from './CreateWorkflowDraftFromPromptResponseDataAi.ts';
import { CreateWorkflowDraftFromPromptResponseDataGraph, CreateWorkflowDraftFromPromptResponseDataGraphFromJSON, CreateWorkflowDraftFromPromptResponseDataGraphToJSON } from './CreateWorkflowDraftFromPromptResponseDataGraph.ts';
import { CreateWorkflowDraftFromPromptResponseDataSteps, CreateWorkflowDraftFromPromptResponseDataStepsFromJSON, CreateWorkflowDraftFromPromptResponseDataStepsToJSON } from './CreateWorkflowDraftFromPromptResponseDataSteps.ts';
import { WorkflowResponseDataIssues, WorkflowResponseDataIssuesFromJSON, WorkflowResponseDataIssuesToJSON } from '../common/WorkflowResponseDataIssues.ts';
export interface CreateWorkflowDraftFromPromptResponseData {
	name: string;
	summary: string;
	graph: CreateWorkflowDraftFromPromptResponseDataGraph;
	steps: Array<CreateWorkflowDraftFromPromptResponseDataSteps>;
	issues: Array<WorkflowResponseDataIssues>;
	/** true = activation would be refused until the issues are fixed (it can still be saved, off). */
	blocking: boolean;
	/** What the server dropped or changed from the AI's reply. */
	warnings: Array<string>;
	/** What was asked for that no step can do. */
	unsupported: Array<string>;
	ai: CreateWorkflowDraftFromPromptResponseDataAi;
	attempts: number;
}
export function CreateWorkflowDraftFromPromptResponseDataFromJSON(json: any): CreateWorkflowDraftFromPromptResponseData {
	return CreateWorkflowDraftFromPromptResponseDataFromJSONTyped(json, false);
}
export function CreateWorkflowDraftFromPromptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptResponseData {
	if (json == null) return json;
	return {
		'name': json['name'],
		'summary': json['summary'],
		'graph': CreateWorkflowDraftFromPromptResponseDataGraphFromJSON(json['graph']),
		'steps': ((json['steps'] as Array<any>).map(CreateWorkflowDraftFromPromptResponseDataStepsFromJSON)),
		'issues': ((json['issues'] as Array<any>).map(WorkflowResponseDataIssuesFromJSON)),
		'blocking': json['blocking'],
		'warnings': json['warnings'],
		'unsupported': json['unsupported'],
		'ai': CreateWorkflowDraftFromPromptResponseDataAiFromJSON(json['ai']),
		'attempts': json['attempts'],
	};
}
export function CreateWorkflowDraftFromPromptResponseDataToJSON(value?: CreateWorkflowDraftFromPromptResponseData | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'summary': value.summary,
		'graph': CreateWorkflowDraftFromPromptResponseDataGraphToJSON(value.graph),
		'steps': ((value.steps as Array<any>).map(CreateWorkflowDraftFromPromptResponseDataStepsToJSON)),
		'issues': ((value.issues as Array<any>).map(WorkflowResponseDataIssuesToJSON)),
		'blocking': value.blocking,
		'warnings': value.warnings,
		'unsupported': value.unsupported,
		'ai': CreateWorkflowDraftFromPromptResponseDataAiToJSON(value.ai),
		'attempts': value.attempts,
	};
}
