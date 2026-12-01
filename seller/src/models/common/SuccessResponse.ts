import { exists, mapValues } from '../../runtime.ts';
export interface SuccessResponse {
  success: boolean;
}

export function SuccessResponseFromJSON(json: any): SuccessResponse {
  return SuccessResponseFromJSONTyped(json, false);
}

export function SuccessResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SuccessResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'success': json['success'],
  };
}

export function SuccessResponseToJSON(value?: SuccessResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'success': value.success,
  };
}

