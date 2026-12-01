import { BuyerCompanyResponseDataAddresses, BuyerCompanyResponseDataAddressesFromJSON, BuyerCompanyResponseDataAddressesToJSON } from './BuyerCompanyResponseDataAddresses.ts';
import { BuyerCompanyResponseDataMembers, BuyerCompanyResponseDataMembersFromJSON, BuyerCompanyResponseDataMembersToJSON } from './BuyerCompanyResponseDataMembers.ts';
import { BuyerCompanyResponseDataYou, BuyerCompanyResponseDataYouFromJSON, BuyerCompanyResponseDataYouToJSON } from './BuyerCompanyResponseDataYou.ts';
export interface BuyerCompanyResponseData {
	id: string;
	name: string;
	taxId?: string | null;
	website?: string | null;
	addresses: Array<BuyerCompanyResponseDataAddresses>;
	you: BuyerCompanyResponseDataYou;
	members: Array<BuyerCompanyResponseDataMembers>;
}
export function BuyerCompanyResponseDataFromJSON(json: any): BuyerCompanyResponseData {
	return BuyerCompanyResponseDataFromJSONTyped(json, false);
}
export function BuyerCompanyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerCompanyResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'taxId': json['taxId'] ?? undefined,
		'website': json['website'] ?? undefined,
		'addresses': ((json['addresses'] as Array<any>).map(BuyerCompanyResponseDataAddressesFromJSON)),
		'you': BuyerCompanyResponseDataYouFromJSON(json['you']),
		'members': ((json['members'] as Array<any>).map(BuyerCompanyResponseDataMembersFromJSON)),
	};
}
export function BuyerCompanyResponseDataToJSON(value?: BuyerCompanyResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'taxId': value.taxId,
		'website': value.website,
		'addresses': ((value.addresses as Array<any>).map(BuyerCompanyResponseDataAddressesToJSON)),
		'you': BuyerCompanyResponseDataYouToJSON(value.you),
		'members': ((value.members as Array<any>).map(BuyerCompanyResponseDataMembersToJSON)),
	};
}
