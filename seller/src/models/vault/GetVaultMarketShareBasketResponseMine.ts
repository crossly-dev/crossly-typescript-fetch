import { GetVaultMarketShareBasketResponseMineMembers, GetVaultMarketShareBasketResponseMineMembersFromJSON, GetVaultMarketShareBasketResponseMineMembersToJSON } from './GetVaultMarketShareBasketResponseMineMembers.ts';
export interface GetVaultMarketShareBasketResponseMine {
	valueCents: number;
	members: Array<GetVaultMarketShareBasketResponseMineMembers>;
}
export function GetVaultMarketShareBasketResponseMineFromJSON(json: any): GetVaultMarketShareBasketResponseMine {
	return GetVaultMarketShareBasketResponseMineFromJSONTyped(json, false);
}
export function GetVaultMarketShareBasketResponseMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareBasketResponseMine {
	if (json == null) return json;
	return {
		'valueCents': json['valueCents'],
		'members': ((json['members'] as Array<any>).map(GetVaultMarketShareBasketResponseMineMembersFromJSON)),
	};
}
export function GetVaultMarketShareBasketResponseMineToJSON(value?: GetVaultMarketShareBasketResponseMine | null): any {
	if (value == null) return value;
	return {
		'valueCents': value.valueCents,
		'members': ((value.members as Array<any>).map(GetVaultMarketShareBasketResponseMineMembersToJSON)),
	};
}
