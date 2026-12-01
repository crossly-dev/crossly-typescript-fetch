import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleBuyerInviteRequest {
  email: string;
  catalogIds: Array<string>;
}

export function CreateWholesaleBuyerInviteRequestFromJSON(json: any): CreateWholesaleBuyerInviteRequest {
  return CreateWholesaleBuyerInviteRequestFromJSONTyped(json, false);
}

export function CreateWholesaleBuyerInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleBuyerInviteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'email': json['email'],
    'catalogIds': json['catalogIds'],
  };
}

export function CreateWholesaleBuyerInviteRequestToJSON(value?: CreateWholesaleBuyerInviteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'email': value.email,
    'catalogIds': value.catalogIds,
  };
}

