import { UpdateLoyaltyClubRequestTiers, UpdateLoyaltyClubRequestTiersFromJSON, UpdateLoyaltyClubRequestTiersToJSON } from './UpdateLoyaltyClubRequestTiers.ts';
export interface UpdateLoyaltyClubRequest {
	name: string;
	tiers: Array<UpdateLoyaltyClubRequestTiers>;
	description?: string | null;
	active?: boolean;
}
export function UpdateLoyaltyClubRequestFromJSON(json: any): UpdateLoyaltyClubRequest {
	return UpdateLoyaltyClubRequestFromJSONTyped(json, false);
}
export function UpdateLoyaltyClubRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyClubRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'tiers': ((json['tiers'] as Array<any>).map(UpdateLoyaltyClubRequestTiersFromJSON)),
		'description': json['description'] ?? undefined,
		'active': json['active'] ?? undefined,
	};
}
export function UpdateLoyaltyClubRequestToJSON(value?: UpdateLoyaltyClubRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'tiers': ((value.tiers as Array<any>).map(UpdateLoyaltyClubRequestTiersToJSON)),
		'description': value.description,
		'active': value.active,
	};
}
