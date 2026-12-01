export interface CreateWorkflowChainRequestSteps {
	stepType: CreateWorkflowChainRequestStepsStepTypeEnum;
	actionId?: string;
	actionConfig?: { [key: string]: any; };
	waitMs?: number;
}
export enum CreateWorkflowChainRequestStepsStepTypeEnum {
	Action = 'action',
	Condition = 'condition',
	Wait = 'wait'
}
export function CreateWorkflowChainRequestStepsFromJSON(json: any): CreateWorkflowChainRequestSteps {
	return CreateWorkflowChainRequestStepsFromJSONTyped(json, false);
}
export function CreateWorkflowChainRequestStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowChainRequestSteps {
	if (json == null) return json;
	return {
		'stepType': json['stepType'],
		'actionId': json['actionId'] ?? undefined,
		'actionConfig': json['actionConfig'] ?? undefined,
		'waitMs': json['waitMs'] ?? undefined,
	};
}
export function CreateWorkflowChainRequestStepsToJSON(value?: CreateWorkflowChainRequestSteps | null): any {
	if (value == null) return value;
	return {
		'stepType': value.stepType,
		'actionId': value.actionId,
		'actionConfig': value.actionConfig,
		'waitMs': value.waitMs,
	};
}
