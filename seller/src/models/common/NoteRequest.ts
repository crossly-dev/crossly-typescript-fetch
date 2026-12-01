import { exists, mapValues } from '../../runtime.ts';
export interface NoteRequest {
  note?: string;
}

export function NoteRequestFromJSON(json: any): NoteRequest {
  return NoteRequestFromJSONTyped(json, false);
}

export function NoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): NoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function NoteRequestToJSON(value?: NoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'note': value.note,
  };
}

