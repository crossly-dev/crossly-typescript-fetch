import { exists, mapValues } from '../../runtime.ts';
export interface BuyerCompanyResponseDataAddresses {
  id: string;
  label: string;
  name: string;
  line1: string;
  line2?: string | null;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  phone?: string | null;
  isDefault?: boolean | null;
}

export function BuyerCompanyResponseDataAddressesFromJSON(json: any): BuyerCompanyResponseDataAddresses {
  return BuyerCompanyResponseDataAddressesFromJSONTyped(json, false);
}

export function BuyerCompanyResponseDataAddressesFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerCompanyResponseDataAddresses {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'name': json['name'],
    'line1': json['line1'],
    'line2': !exists(json, 'line2') ? undefined : json['line2'],
    'city': json['city'],
    'region': json['region'],
    'postalCode': json['postalCode'],
    'country': json['country'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
    'isDefault': !exists(json, 'isDefault') ? undefined : json['isDefault'],
  };
}

export function BuyerCompanyResponseDataAddressesToJSON(value?: BuyerCompanyResponseDataAddresses | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'name': value.name,
    'line1': value.line1,
    'line2': value.line2,
    'city': value.city,
    'region': value.region,
    'postalCode': value.postalCode,
    'country': value.country,
    'phone': value.phone,
    'isDefault': value.isDefault,
  };
}

