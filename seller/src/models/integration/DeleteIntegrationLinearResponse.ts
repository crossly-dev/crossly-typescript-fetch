import { exists, mapValues } from '../../runtime.ts';
export interface DeleteIntegrationLinearResponse {
  disconnected: boolean;
  revokedAtLinear: boolean;
}

export function DeleteIntegrationLinearResponseFromJSON(json: any): DeleteIntegrationLinearResponse {
  return DeleteIntegrationLinearResponseFromJSONTyped(json, false);
}

export function DeleteIntegrationLinearResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteIntegrationLinearResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'disconnected': json['disconnected'],
    'revokedAtLinear': json['revokedAtLinear'],
  };
}

export function DeleteIntegrationLinearResponseToJSON(value?: DeleteIntegrationLinearResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'disconnected': value.disconnected,
    'revokedAtLinear': value.revokedAtLinear,
  };
}

