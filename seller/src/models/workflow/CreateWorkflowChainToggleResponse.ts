import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowChainToggleResponseChain,
  CreateWorkflowChainToggleResponseChainFromJSON,
  CreateWorkflowChainToggleResponseChainFromJSONTyped,
  CreateWorkflowChainToggleResponseChainToJSON,
} from './CreateWorkflowChainToggleResponseChain.ts';

export interface CreateWorkflowChainToggleResponse {
  chain: CreateWorkflowChainToggleResponseChain;
}

export function CreateWorkflowChainToggleResponseFromJSON(json: any): CreateWorkflowChainToggleResponse {
  return CreateWorkflowChainToggleResponseFromJSONTyped(json, false);
}

export function CreateWorkflowChainToggleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowChainToggleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': CreateWorkflowChainToggleResponseChainFromJSON(json['chain']),
  };
}

export function CreateWorkflowChainToggleResponseToJSON(value?: CreateWorkflowChainToggleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': CreateWorkflowChainToggleResponseChainToJSON(value.chain),
  };
}

