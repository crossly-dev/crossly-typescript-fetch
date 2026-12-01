import { GetVaultMarketEntityByIdResponseCan, GetVaultMarketEntityByIdResponseCanFromJSON, GetVaultMarketEntityByIdResponseCanToJSON } from './GetVaultMarketEntityByIdResponseCan.ts';
import { GetVaultMarketEntityByIdResponseEntity, GetVaultMarketEntityByIdResponseEntityFromJSON, GetVaultMarketEntityByIdResponseEntityToJSON } from './GetVaultMarketEntityByIdResponseEntity.ts';
import { GetVaultMarketEntityByIdResponseHalts, GetVaultMarketEntityByIdResponseHaltsFromJSON, GetVaultMarketEntityByIdResponseHaltsToJSON } from './GetVaultMarketEntityByIdResponseHalts.ts';
import { GetVaultMarketEntityByIdResponseMembers, GetVaultMarketEntityByIdResponseMembersFromJSON, GetVaultMarketEntityByIdResponseMembersToJSON } from './GetVaultMarketEntityByIdResponseMembers.ts';
import { GetVaultMarketEntityByIdResponseSubaccounts, GetVaultMarketEntityByIdResponseSubaccountsFromJSON, GetVaultMarketEntityByIdResponseSubaccountsToJSON } from './GetVaultMarketEntityByIdResponseSubaccounts.ts';
export interface CreateVaultMarketEntityResponse {
	onboardingUrl?: string | null;
	entity: GetVaultMarketEntityByIdResponseEntity;
	myRole: CreateVaultMarketEntityResponseMyRoleEnum;
	can: GetVaultMarketEntityByIdResponseCan;
	members: Array<GetVaultMarketEntityByIdResponseMembers>;
	subaccounts: Array<GetVaultMarketEntityByIdResponseSubaccounts>;
	halts: Array<GetVaultMarketEntityByIdResponseHalts>;
}
export enum CreateVaultMarketEntityResponseMyRoleEnum {
	Viewer = 'viewer',
	Trader = 'trader',
	Admin = 'admin',
	Ops = 'ops',
	Risk = 'risk'
}
export function CreateVaultMarketEntityResponseFromJSON(json: any): CreateVaultMarketEntityResponse {
	return CreateVaultMarketEntityResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketEntityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityResponse {
	if (json == null) return json;
	return {
		'onboardingUrl': json['onboardingUrl'] ?? undefined,
		'entity': GetVaultMarketEntityByIdResponseEntityFromJSON(json['entity']),
		'myRole': json['myRole'],
		'can': GetVaultMarketEntityByIdResponseCanFromJSON(json['can']),
		'members': ((json['members'] as Array<any>).map(GetVaultMarketEntityByIdResponseMembersFromJSON)),
		'subaccounts': ((json['subaccounts'] as Array<any>).map(GetVaultMarketEntityByIdResponseSubaccountsFromJSON)),
		'halts': ((json['halts'] as Array<any>).map(GetVaultMarketEntityByIdResponseHaltsFromJSON)),
	};
}
export function CreateVaultMarketEntityResponseToJSON(value?: CreateVaultMarketEntityResponse | null): any {
	if (value == null) return value;
	return {
		'onboardingUrl': value.onboardingUrl,
		'entity': GetVaultMarketEntityByIdResponseEntityToJSON(value.entity),
		'myRole': value.myRole,
		'can': GetVaultMarketEntityByIdResponseCanToJSON(value.can),
		'members': ((value.members as Array<any>).map(GetVaultMarketEntityByIdResponseMembersToJSON)),
		'subaccounts': ((value.subaccounts as Array<any>).map(GetVaultMarketEntityByIdResponseSubaccountsToJSON)),
		'halts': ((value.halts as Array<any>).map(GetVaultMarketEntityByIdResponseHaltsToJSON)),
	};
}
