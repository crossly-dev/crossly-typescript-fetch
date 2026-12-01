import { exists, mapValues } from '../../runtime.ts';
export interface UpdateAiRoutingRequestChain {
  keyId: string;
  model?: string | null;
}

export function UpdateAiRoutingRequestChainFromJSON(json: any): UpdateAiRoutingRequestChain {
  return UpdateAiRoutingRequestChainFromJSONTyped(json, false);
}

export function UpdateAiRoutingRequestChainFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiRoutingRequestChain {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'keyId': json['keyId'],
    'model': !exists(json, 'model') ? undefined : json['model'],
  };
}

export function UpdateAiRoutingRequestChainToJSON(value?: UpdateAiRoutingRequestChain | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'keyId': value.keyId,
    'model': value.model,
  };
}

