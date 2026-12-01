import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingEventRequestOneOf3OrderBuyer {
  username?: string;
  name?: string;
  email?: string;
  address?: { [key: string]: any; };
}

export function CreateListingEventRequestOneOf3OrderBuyerFromJSON(json: any): CreateListingEventRequestOneOf3OrderBuyer {
  return CreateListingEventRequestOneOf3OrderBuyerFromJSONTyped(json, false);
}

export function CreateListingEventRequestOneOf3OrderBuyerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEventRequestOneOf3OrderBuyer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': !exists(json, 'username') ? undefined : json['username'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'address': !exists(json, 'address') ? undefined : json['address'],
  };
}

export function CreateListingEventRequestOneOf3OrderBuyerToJSON(value?: CreateListingEventRequestOneOf3OrderBuyer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
    'name': value.name,
    'email': value.email,
    'address': value.address,
  };
}

