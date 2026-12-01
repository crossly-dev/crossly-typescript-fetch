import { exists, mapValues } from '../../runtime.ts';
export interface UpdateCustomerNoteRequest {
  notes: string;
}

export function UpdateCustomerNoteRequestFromJSON(json: any): UpdateCustomerNoteRequest {
  return UpdateCustomerNoteRequestFromJSONTyped(json, false);
}

export function UpdateCustomerNoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCustomerNoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'notes': json['notes'],
  };
}

export function UpdateCustomerNoteRequestToJSON(value?: UpdateCustomerNoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'notes': value.notes,
  };
}

