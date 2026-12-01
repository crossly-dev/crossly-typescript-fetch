import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCommandFailRequest {
  reason: string;
  permanent?: boolean;
}

export function CreateListingCommandFailRequestFromJSON(json: any): CreateListingCommandFailRequest {
  return CreateListingCommandFailRequestFromJSONTyped(json, false);
}

export function CreateListingCommandFailRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCommandFailRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'permanent': !exists(json, 'permanent') ? undefined : json['permanent'],
  };
}

export function CreateListingCommandFailRequestToJSON(value?: CreateListingCommandFailRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'permanent': value.permanent,
  };
}

