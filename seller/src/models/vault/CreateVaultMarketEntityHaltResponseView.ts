import { CreateVaultMarketEntityHaltResponseViewSubaccounts, CreateVaultMarketEntityHaltResponseViewSubaccountsFromJSON, CreateVaultMarketEntityHaltResponseViewSubaccountsToJSON } from './CreateVaultMarketEntityHaltResponseViewSubaccounts.ts';
import { GetVaultMarketEntityByIdResponseCan, GetVaultMarketEntityByIdResponseCanFromJSON, GetVaultMarketEntityByIdResponseCanToJSON } from './GetVaultMarketEntityByIdResponseCan.ts';
import { GetVaultMarketEntityByIdResponseEntity, GetVaultMarketEntityByIdResponseEntityFromJSON, GetVaultMarketEntityByIdResponseEntityToJSON } from './GetVaultMarketEntityByIdResponseEntity.ts';
import { GetVaultMarketEntityByIdResponseHalts, GetVaultMarketEntityByIdResponseHaltsFromJSON, GetVaultMarketEntityByIdResponseHaltsToJSON } from './GetVaultMarketEntityByIdResponseHalts.ts';
import { GetVaultMarketEntityByIdResponseMembers, GetVaultMarketEntityByIdResponseMembersFromJSON, GetVaultMarketEntityByIdResponseMembersToJSON } from './GetVaultMarketEntityByIdResponseMembers.ts';
export interface CreateVaultMarketEntityHaltResponseView {
	entity: GetVaultMarketEntityByIdResponseEntity;
	myRole: CreateVaultMarketEntityHaltResponseViewMyRoleEnum;
	can: GetVaultMarketEntityByIdResponseCan;
	members: Array<GetVaultMarketEntityByIdResponseMembers>;
	subaccounts: Array<CreateVaultMarketEntityHaltResponseViewSubaccounts>;
	halts: Array<GetVaultMarketEntityByIdResponseHalts>;
}
export enum CreateVaultMarketEntityHaltResponseViewMyRoleEnum {
	Viewer = 'viewer',
	Trader = 'trader',
	Admin = 'admin',
	Ops = 'ops',
	Risk = 'risk'
}
export function CreateVaultMarketEntityHaltResponseViewFromJSON(json: any): CreateVaultMarketEntityHaltResponseView {
	return CreateVaultMarketEntityHaltResponseViewFromJSONTyped(json, false);
}
export function CreateVaultMarketEntityHaltResponseViewFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityHaltResponseView {
	if (json == null) return json;
	return {
		'entity': GetVaultMarketEntityByIdResponseEntityFromJSON(json['entity']),
		'myRole': json['myRole'],
		'can': GetVaultMarketEntityByIdResponseCanFromJSON(json['can']),
		'members': ((json['members'] as Array<any>).map(GetVaultMarketEntityByIdResponseMembersFromJSON)),
		'subaccounts': ((json['subaccounts'] as Array<any>).map(CreateVaultMarketEntityHaltResponseViewSubaccountsFromJSON)),
		'halts': ((json['halts'] as Array<any>).map(GetVaultMarketEntityByIdResponseHaltsFromJSON)),
	};
}
export function CreateVaultMarketEntityHaltResponseViewToJSON(value?: CreateVaultMarketEntityHaltResponseView | null): any {
	if (value == null) return value;
	return {
		'entity': GetVaultMarketEntityByIdResponseEntityToJSON(value.entity),
		'myRole': value.myRole,
		'can': GetVaultMarketEntityByIdResponseCanToJSON(value.can),
		'members': ((value.members as Array<any>).map(GetVaultMarketEntityByIdResponseMembersToJSON)),
		'subaccounts': ((value.subaccounts as Array<any>).map(CreateVaultMarketEntityHaltResponseViewSubaccountsToJSON)),
		'halts': ((value.halts as Array<any>).map(GetVaultMarketEntityByIdResponseHaltsToJSON)),
	};
}
