import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateOrderDeliveredResponse {
  delivered: boolean;
}

export function CreateSandboxSimulateOrderDeliveredResponseFromJSON(json: any): CreateSandboxSimulateOrderDeliveredResponse {
  return CreateSandboxSimulateOrderDeliveredResponseFromJSONTyped(json, false);
}

export function CreateSandboxSimulateOrderDeliveredResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderDeliveredResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'delivered': json['delivered'],
  };
}

export function CreateSandboxSimulateOrderDeliveredResponseToJSON(value?: CreateSandboxSimulateOrderDeliveredResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'delivered': value.delivered,
  };
}

