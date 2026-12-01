import { exists, mapValues } from '../../runtime.ts';
import {
  ListProfileSourcesItemConnections,
  ListProfileSourcesItemConnectionsFromJSON,
  ListProfileSourcesItemConnectionsFromJSONTyped,
  ListProfileSourcesItemConnectionsToJSON,
} from './ListProfileSourcesItemConnections.ts';
import {
  ListProfileSourcesItemStores,
  ListProfileSourcesItemStoresFromJSON,
  ListProfileSourcesItemStoresFromJSONTyped,
  ListProfileSourcesItemStoresToJSON,
} from './ListProfileSourcesItemStores.ts';

export interface ListProfileSourcesItem {
  ownerUserId: string;
  ownerHandle?: string | null;
  role: ListProfileSourcesItemRoleEnum;
  stores: Array<ListProfileSourcesItemStores>;
  connections: Array<ListProfileSourcesItemConnections>;
}

export enum ListProfileSourcesItemRoleEnum {
  Team = 'team',
  Self = 'self'
}

export function ListProfileSourcesItemFromJSON(json: any): ListProfileSourcesItem {
  return ListProfileSourcesItemFromJSONTyped(json, false);
}

export function ListProfileSourcesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileSourcesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownerUserId': json['ownerUserId'],
    'ownerHandle': !exists(json, 'ownerHandle') ? undefined : json['ownerHandle'],
    'role': json['role'],
    'stores': ((json['stores'] as Array<any>).map(ListProfileSourcesItemStoresFromJSON)),
    'connections': ((json['connections'] as Array<any>).map(ListProfileSourcesItemConnectionsFromJSON)),
  };
}

export function ListProfileSourcesItemToJSON(value?: ListProfileSourcesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ownerUserId': value.ownerUserId,
    'ownerHandle': value.ownerHandle,
    'role': value.role,
    'stores': ((value.stores as Array<any>).map(ListProfileSourcesItemStoresToJSON)),
    'connections': ((value.connections as Array<any>).map(ListProfileSourcesItemConnectionsToJSON)),
  };
}

