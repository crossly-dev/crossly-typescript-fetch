import { exists, mapValues } from '../../runtime.ts';
export interface CreateEmailEventConfirmResponse {
  id: string;
  status: string;
  detail?: string | null;
}

export function CreateEmailEventConfirmResponseFromJSON(json: any): CreateEmailEventConfirmResponse {
  return CreateEmailEventConfirmResponseFromJSONTyped(json, false);
}

export function CreateEmailEventConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailEventConfirmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
  };
}

export function CreateEmailEventConfirmResponseToJSON(value?: CreateEmailEventConfirmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'detail': value.detail,
  };
}

