import { exists, mapValues } from '../../runtime.ts';
export interface ListPrintMailCredentialsItemReturnAddress {
  name: string;
  company?: string | null;
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  zip: string;
  /**
   * ISO 3166-1 alpha-2.
   */
  country: string;
}

export function ListPrintMailCredentialsItemReturnAddressFromJSON(json: any): ListPrintMailCredentialsItemReturnAddress {
  return ListPrintMailCredentialsItemReturnAddressFromJSONTyped(json, false);
}

export function ListPrintMailCredentialsItemReturnAddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPrintMailCredentialsItemReturnAddress {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'company': !exists(json, 'company') ? undefined : json['company'],
    'line1': json['line1'],
    'line2': !exists(json, 'line2') ? undefined : json['line2'],
    'city': json['city'],
    'state': json['state'],
    'zip': json['zip'],
    'country': json['country'],
  };
}

export function ListPrintMailCredentialsItemReturnAddressToJSON(value?: ListPrintMailCredentialsItemReturnAddress | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'company': value.company,
    'line1': value.line1,
    'line2': value.line2,
    'city': value.city,
    'state': value.state,
    'zip': value.zip,
    'country': value.country,
  };
}

