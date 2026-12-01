import { CreateWorkflowChainToggleResponseChain, CreateWorkflowChainToggleResponseChainFromJSON, CreateWorkflowChainToggleResponseChainToJSON } from './CreateWorkflowChainToggleResponseChain.ts';
import { GetWorkflowChainResponseSteps, GetWorkflowChainResponseStepsFromJSON, GetWorkflowChainResponseStepsToJSON } from './GetWorkflowChainResponseSteps.ts';
export interface GetWorkflowChainResponse {
	chain: CreateWorkflowChainToggleResponseChain;
	steps: Array<GetWorkflowChainResponseSteps>;
}
export function GetWorkflowChainResponseFromJSON(json: any): GetWorkflowChainResponse {
	return GetWorkflowChainResponseFromJSONTyped(json, false);
}
export function GetWorkflowChainResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowChainResponse {
	if (json == null) return json;
	return {
		'chain': CreateWorkflowChainToggleResponseChainFromJSON(json['chain']),
		'steps': ((json['steps'] as Array<any>).map(GetWorkflowChainResponseStepsFromJSON)),
	};
}
export function GetWorkflowChainResponseToJSON(value?: GetWorkflowChainResponse | null): any {
	if (value == null) return value;
	return {
		'chain': CreateWorkflowChainToggleResponseChainToJSON(value.chain),
		'steps': ((value.steps as Array<any>).map(GetWorkflowChainResponseStepsToJSON)),
	};
}
