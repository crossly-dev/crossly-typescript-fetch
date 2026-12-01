import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateAiRoutingRequestChain,
  UpdateAiRoutingRequestChainFromJSON,
  UpdateAiRoutingRequestChainFromJSONTyped,
  UpdateAiRoutingRequestChainToJSON,
} from './UpdateAiRoutingRequestChain.ts';

export interface UpdateAiRoutingRequest {
  /**
   * The scope's own chain, first = primary; [] = only the "All" keys serve it.
   */
  chain?: Array<UpdateAiRoutingRequestChain>;
  enabled?: boolean | null;
  model?: string | null;
}

export function UpdateAiRoutingRequestFromJSON(json: any): UpdateAiRoutingRequest {
  return UpdateAiRoutingRequestFromJSONTyped(json, false);
}

export function UpdateAiRoutingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiRoutingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': !exists(json, 'chain') ? undefined : ((json['chain'] as Array<any>).map(UpdateAiRoutingRequestChainFromJSON)),
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'model': !exists(json, 'model') ? undefined : json['model'],
  };
}

export function UpdateAiRoutingRequestToJSON(value?: UpdateAiRoutingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain === undefined ? undefined : ((value.chain as Array<any>).map(UpdateAiRoutingRequestChainToJSON)),
    'enabled': value.enabled,
    'model': value.model,
  };
}

