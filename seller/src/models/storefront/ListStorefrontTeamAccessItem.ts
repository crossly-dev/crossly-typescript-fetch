import { exists, mapValues } from '../../runtime.ts';
export interface ListStorefrontTeamAccessItem {
  id: string;
  createdAt: Date;
  revokedAt?: Date | null;
  scopes: Array<string>;
  ownerUserId: string;
  storefrontId?: string | null;
  memberUserId: string;
  spendingCapCents?: number | null;
  updatedByUserId?: string | null;
  limits: { [key: string]: any; };
  roleId?: string | null;
  overrides: Array<string>;
}

export function ListStorefrontTeamAccessItemFromJSON(json: any): ListStorefrontTeamAccessItem {
  return ListStorefrontTeamAccessItemFromJSONTyped(json, false);
}

export function ListStorefrontTeamAccessItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontTeamAccessItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'revokedAt': !exists(json, 'revokedAt') ? undefined : (json['revokedAt'] === null ? null : new Date(json['revokedAt'])),
    'scopes': json['scopes'],
    'ownerUserId': json['ownerUserId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'memberUserId': json['memberUserId'],
    'spendingCapCents': !exists(json, 'spendingCapCents') ? undefined : json['spendingCapCents'],
    'updatedByUserId': !exists(json, 'updatedByUserId') ? undefined : json['updatedByUserId'],
    'limits': json['limits'],
    'roleId': !exists(json, 'roleId') ? undefined : json['roleId'],
    'overrides': json['overrides'],
  };
}

export function ListStorefrontTeamAccessItemToJSON(value?: ListStorefrontTeamAccessItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'revokedAt': value.revokedAt === undefined ? undefined : (value.revokedAt === null ? null : value.revokedAt.toISOString()),
    'scopes': value.scopes,
    'ownerUserId': value.ownerUserId,
    'storefrontId': value.storefrontId,
    'memberUserId': value.memberUserId,
    'spendingCapCents': value.spendingCapCents,
    'updatedByUserId': value.updatedByUserId,
    'limits': value.limits,
    'roleId': value.roleId,
    'overrides': value.overrides,
  };
}

