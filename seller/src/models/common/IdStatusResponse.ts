import { exists, mapValues } from '../../runtime.ts';
export interface IdStatusResponse {
  id: string;
  status: string;
}

export function IdStatusResponseFromJSON(json: any): IdStatusResponse {
  return IdStatusResponseFromJSONTyped(json, false);
}

export function IdStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): IdStatusResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
  };
}

export function IdStatusResponseToJSON(value?: IdStatusResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
  };
}

