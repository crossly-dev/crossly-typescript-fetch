import { exists, mapValues } from '../../runtime.ts';
export interface DeleteDropResponse {
  cancelled: boolean;
}

export function DeleteDropResponseFromJSON(json: any): DeleteDropResponse {
  return DeleteDropResponseFromJSONTyped(json, false);
}

export function DeleteDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cancelled': json['cancelled'],
  };
}

export function DeleteDropResponseToJSON(value?: DeleteDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cancelled': value.cancelled,
  };
}

