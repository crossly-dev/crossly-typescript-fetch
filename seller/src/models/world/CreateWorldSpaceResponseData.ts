import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldSpaceResponseData {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  status: string;
  slug: string;
  about?: string | null;
  venue: string;
  hostUserId: string;
  gateChain?: string | null;
  gateContract?: string | null;
  gateName?: string | null;
  membership: string;
}

export function CreateWorldSpaceResponseDataFromJSON(json: any): CreateWorldSpaceResponseData {
  return CreateWorldSpaceResponseDataFromJSONTyped(json, false);
}

export function CreateWorldSpaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'status': json['status'],
    'slug': json['slug'],
    'about': !exists(json, 'about') ? undefined : json['about'],
    'venue': json['venue'],
    'hostUserId': json['hostUserId'],
    'gateChain': !exists(json, 'gateChain') ? undefined : json['gateChain'],
    'gateContract': !exists(json, 'gateContract') ? undefined : json['gateContract'],
    'gateName': !exists(json, 'gateName') ? undefined : json['gateName'],
    'membership': json['membership'],
  };
}

export function CreateWorldSpaceResponseDataToJSON(value?: CreateWorldSpaceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'status': value.status,
    'slug': value.slug,
    'about': value.about,
    'venue': value.venue,
    'hostUserId': value.hostUserId,
    'gateChain': value.gateChain,
    'gateContract': value.gateContract,
    'gateName': value.gateName,
    'membership': value.membership,
  };
}

