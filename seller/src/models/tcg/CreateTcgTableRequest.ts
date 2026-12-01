import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgTableRequest {
  starter?: string;
}

export function CreateTcgTableRequestFromJSON(json: any): CreateTcgTableRequest {
  return CreateTcgTableRequestFromJSONTyped(json, false);
}

export function CreateTcgTableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgTableRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'starter': !exists(json, 'starter') ? undefined : json['starter'],
  };
}

export function CreateTcgTableRequestToJSON(value?: CreateTcgTableRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'starter': value.starter,
  };
}

