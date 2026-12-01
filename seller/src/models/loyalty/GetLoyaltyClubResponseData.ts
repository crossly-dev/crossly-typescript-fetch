import { GetLoyaltyClubResponseDataTiers, GetLoyaltyClubResponseDataTiersFromJSON, GetLoyaltyClubResponseDataTiersToJSON } from './GetLoyaltyClubResponseDataTiers.ts';
export interface GetLoyaltyClubResponseData {
	id: string;
	storefrontId?: string | null;
	name: string;
	description?: string | null;
	active: boolean;
	tiers: Array<GetLoyaltyClubResponseDataTiers>;
	memberCount: number;
}
export function GetLoyaltyClubResponseDataFromJSON(json: any): GetLoyaltyClubResponseData {
	return GetLoyaltyClubResponseDataFromJSONTyped(json, false);
}
export function GetLoyaltyClubResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyClubResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'active': json['active'],
		'tiers': ((json['tiers'] as Array<any>).map(GetLoyaltyClubResponseDataTiersFromJSON)),
		'memberCount': json['memberCount'],
	};
}
export function GetLoyaltyClubResponseDataToJSON(value?: GetLoyaltyClubResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'storefrontId': value.storefrontId,
		'name': value.name,
		'description': value.description,
		'active': value.active,
		'tiers': ((value.tiers as Array<any>).map(GetLoyaltyClubResponseDataTiersToJSON)),
		'memberCount': value.memberCount,
	};
}
