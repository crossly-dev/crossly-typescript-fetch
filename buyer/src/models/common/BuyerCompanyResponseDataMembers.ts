import { exists, mapValues } from '../../runtime.ts';
export interface BuyerCompanyResponseDataMembers {
  id: string;
  userId?: string | null;
  email?: string | null;
  name?: string | null;
  role: BuyerCompanyResponseDataMembersRoleEnum;
  approvalLimitCents?: number | null;
  invited: boolean;
  joinedAt?: Date | null;
}

export enum BuyerCompanyResponseDataMembersRoleEnum {
  Buyer = 'buyer',
  Owner = 'owner',
  Viewer = 'viewer',
  AccountsPayable = 'accounts_payable'
}

export function BuyerCompanyResponseDataMembersFromJSON(json: any): BuyerCompanyResponseDataMembers {
  return BuyerCompanyResponseDataMembersFromJSONTyped(json, false);
}

export function BuyerCompanyResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerCompanyResponseDataMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': !exists(json, 'userId') ? undefined : json['userId'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'role': json['role'],
    'approvalLimitCents': !exists(json, 'approvalLimitCents') ? undefined : json['approvalLimitCents'],
    'invited': json['invited'],
    'joinedAt': !exists(json, 'joinedAt') ? undefined : (json['joinedAt'] === null ? null : new Date(json['joinedAt'])),
  };
}

export function BuyerCompanyResponseDataMembersToJSON(value?: BuyerCompanyResponseDataMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'email': value.email,
    'name': value.name,
    'role': value.role,
    'approvalLimitCents': value.approvalLimitCents,
    'invited': value.invited,
    'joinedAt': value.joinedAt === undefined ? undefined : (value.joinedAt === null ? null : value.joinedAt.toISOString()),
  };
}

