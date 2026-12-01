import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerCompanyResponseDataAddresses,
  BuyerCompanyResponseDataAddressesFromJSON,
  BuyerCompanyResponseDataAddressesFromJSONTyped,
  BuyerCompanyResponseDataAddressesToJSON,
} from './BuyerCompanyResponseDataAddresses.ts';
import {
  BuyerCompanyResponseDataMembers,
  BuyerCompanyResponseDataMembersFromJSON,
  BuyerCompanyResponseDataMembersFromJSONTyped,
  BuyerCompanyResponseDataMembersToJSON,
} from './BuyerCompanyResponseDataMembers.ts';
import {
  BuyerCompanyResponseDataYou,
  BuyerCompanyResponseDataYouFromJSON,
  BuyerCompanyResponseDataYouFromJSONTyped,
  BuyerCompanyResponseDataYouToJSON,
} from './BuyerCompanyResponseDataYou.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'taxId': !exists(json, 'taxId') ? undefined : json['taxId'],
    'website': !exists(json, 'website') ? undefined : json['website'],
    'addresses': ((json['addresses'] as Array<any>).map(BuyerCompanyResponseDataAddressesFromJSON)),
    'you': BuyerCompanyResponseDataYouFromJSON(json['you']),
    'members': ((json['members'] as Array<any>).map(BuyerCompanyResponseDataMembersFromJSON)),
  };
}

export function BuyerCompanyResponseDataToJSON(value?: BuyerCompanyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

