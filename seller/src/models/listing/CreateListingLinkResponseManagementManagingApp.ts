import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingLinkResponseManagementManagingApp {
  /**
   * The Atlas/OAuth client id the app authenticates with.
   */
  clientId: string;
  /**
   * The app's display name ("Infinity").
   */
  name: string;
}

export function CreateListingLinkResponseManagementManagingAppFromJSON(json: any): CreateListingLinkResponseManagementManagingApp {
  return CreateListingLinkResponseManagementManagingAppFromJSONTyped(json, false);
}

export function CreateListingLinkResponseManagementManagingAppFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkResponseManagementManagingApp {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clientId': json['clientId'],
    'name': json['name'],
  };
}

export function CreateListingLinkResponseManagementManagingAppToJSON(value?: CreateListingLinkResponseManagementManagingApp | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clientId': value.clientId,
    'name': value.name,
  };
}

