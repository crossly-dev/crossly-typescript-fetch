import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateListingSoldOutResponse {
  kind: string;
}

export function CreateSandboxSimulateListingSoldOutResponseFromJSON(json: any): CreateSandboxSimulateListingSoldOutResponse {
  return CreateSandboxSimulateListingSoldOutResponseFromJSONTyped(json, false);
}

export function CreateSandboxSimulateListingSoldOutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateListingSoldOutResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
  };
}

export function CreateSandboxSimulateListingSoldOutResponseToJSON(value?: CreateSandboxSimulateListingSoldOutResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
  };
}

