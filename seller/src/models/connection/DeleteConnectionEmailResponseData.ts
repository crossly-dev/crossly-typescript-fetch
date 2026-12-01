import { exists, mapValues } from '../../runtime.ts';
export interface DeleteConnectionEmailResponseData {
  id: string;
  disconnected: boolean;
}

export function DeleteConnectionEmailResponseDataFromJSON(json: any): DeleteConnectionEmailResponseData {
  return DeleteConnectionEmailResponseDataFromJSONTyped(json, false);
}

export function DeleteConnectionEmailResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteConnectionEmailResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'disconnected': json['disconnected'],
  };
}

export function DeleteConnectionEmailResponseDataToJSON(value?: DeleteConnectionEmailResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'disconnected': value.disconnected,
  };
}

