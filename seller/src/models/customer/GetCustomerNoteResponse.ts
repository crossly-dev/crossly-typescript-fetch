import { exists, mapValues } from '../../runtime.ts';
export interface GetCustomerNoteResponse {
  notes?: string;
  updatedAt?: Date | null;
}

export function GetCustomerNoteResponseFromJSON(json: any): GetCustomerNoteResponse {
  return GetCustomerNoteResponseFromJSONTyped(json, false);
}

export function GetCustomerNoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerNoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : (json['updatedAt'] === null ? null : new Date(json['updatedAt'])),
  };
}

export function GetCustomerNoteResponseToJSON(value?: GetCustomerNoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'notes': value.notes,
    'updatedAt': value.updatedAt === undefined ? undefined : (value.updatedAt === null ? null : value.updatedAt.toISOString()),
  };
}

