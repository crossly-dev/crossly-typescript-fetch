import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleGroupsItemMembers {
  buyerUserId: string;
  email: string;
  name?: string | null;
  addedAt: Date;
}

export function ListWholesaleGroupsItemMembersFromJSON(json: any): ListWholesaleGroupsItemMembers {
  return ListWholesaleGroupsItemMembersFromJSONTyped(json, false);
}

export function ListWholesaleGroupsItemMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleGroupsItemMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerUserId': json['buyerUserId'],
    'email': json['email'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'addedAt': (new Date(json['addedAt'])),
  };
}

export function ListWholesaleGroupsItemMembersToJSON(value?: ListWholesaleGroupsItemMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyerUserId': value.buyerUserId,
    'email': value.email,
    'name': value.name,
    'addedAt': (value.addedAt.toISOString()),
  };
}

