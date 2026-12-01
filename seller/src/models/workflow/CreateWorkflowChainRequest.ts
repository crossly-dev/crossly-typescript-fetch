import { CreateWorkflowChainRequestSteps, CreateWorkflowChainRequestStepsFromJSON, CreateWorkflowChainRequestStepsToJSON } from './CreateWorkflowChainRequestSteps.ts';
export interface CreateWorkflowChainRequest {
	name: string;
	triggerId: string;
	steps: Array<CreateWorkflowChainRequestSteps>;
	triggerConfig?: { [key: string]: any; };
	isActive?: boolean;
}
export function CreateWorkflowChainRequestFromJSON(json: any): CreateWorkflowChainRequest {
	return CreateWorkflowChainRequestFromJSONTyped(json, false);
}
export function CreateWorkflowChainRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowChainRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'triggerId': json['triggerId'],
		'steps': ((json['steps'] as Array<any>).map(CreateWorkflowChainRequestStepsFromJSON)),
		'triggerConfig': json['triggerConfig'] ?? undefined,
		'isActive': json['isActive'] ?? undefined,
	};
}
export function CreateWorkflowChainRequestToJSON(value?: CreateWorkflowChainRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'triggerId': value.triggerId,
		'steps': ((value.steps as Array<any>).map(CreateWorkflowChainRequestStepsToJSON)),
		'triggerConfig': value.triggerConfig,
		'isActive': value.isActive,
	};
}
