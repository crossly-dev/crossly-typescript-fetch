import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleBuyerRemoveRequest {
  buyerUserId?: string;
  email?: string;
}

export function CreateWholesaleBuyerRemoveRequestFromJSON(json: any): CreateWholesaleBuyerRemoveRequest {
  return CreateWholesaleBuyerRemoveRequestFromJSONTyped(json, false);
}

export function CreateWholesaleBuyerRemoveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleBuyerRemoveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerUserId': !exists(json, 'buyerUserId') ? undefined : json['buyerUserId'],
    'email': !exists(json, 'email') ? undefined : json['email'],
  };
}

export function CreateWholesaleBuyerRemoveRequestToJSON(value?: CreateWholesaleBuyerRemoveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyerUserId': value.buyerUserId,
    'email': value.email,
  };
}

