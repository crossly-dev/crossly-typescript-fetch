import { exists, mapValues } from '../../runtime.ts';
export interface CreateEmailEventConfirmRequest {
  platformListingDbId?: string;
}

export function CreateEmailEventConfirmRequestFromJSON(json: any): CreateEmailEventConfirmRequest {
  return CreateEmailEventConfirmRequestFromJSONTyped(json, false);
}

export function CreateEmailEventConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailEventConfirmRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingDbId': !exists(json, 'platformListingDbId') ? undefined : json['platformListingDbId'],
  };
}

export function CreateEmailEventConfirmRequestToJSON(value?: CreateEmailEventConfirmRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingDbId': value.platformListingDbId,
  };
}

