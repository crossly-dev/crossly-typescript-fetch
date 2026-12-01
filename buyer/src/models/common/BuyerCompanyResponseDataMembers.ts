import { exists } from '../../runtime.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'userId': json['userId'] ?? undefined,
		'email': json['email'] ?? undefined,
		'name': json['name'] ?? undefined,
		'role': json['role'],
		'approvalLimitCents': json['approvalLimitCents'] ?? undefined,
		'invited': json['invited'],
		'joinedAt': !exists(json, 'joinedAt') ? undefined : (json['joinedAt'] === null ? null : new Date(json['joinedAt'])),
	};
}
export function BuyerCompanyResponseDataMembersToJSON(value?: BuyerCompanyResponseDataMembers | null): any {
	if (value == null) return value;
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
