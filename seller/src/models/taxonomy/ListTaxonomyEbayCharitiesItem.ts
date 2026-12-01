import { exists, mapValues } from '../../runtime.ts';
export interface ListTaxonomyEbayCharitiesItem {
  /**
   * What the listing's `charityId` takes.
   */
  charityOrgId: string;
  name: string;
  missionStatement?: string | null;
  logoUrl?: string | null;
  website?: string | null;
  /**
   * "Nashville, TN" — whatever of city / state / country eBay returns.
   */
  location?: string | null;
  registrationId?: string | null;
}

export function ListTaxonomyEbayCharitiesItemFromJSON(json: any): ListTaxonomyEbayCharitiesItem {
  return ListTaxonomyEbayCharitiesItemFromJSONTyped(json, false);
}

export function ListTaxonomyEbayCharitiesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxonomyEbayCharitiesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'charityOrgId': json['charityOrgId'],
    'name': json['name'],
    'missionStatement': !exists(json, 'missionStatement') ? undefined : json['missionStatement'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'website': !exists(json, 'website') ? undefined : json['website'],
    'location': !exists(json, 'location') ? undefined : json['location'],
    'registrationId': !exists(json, 'registrationId') ? undefined : json['registrationId'],
  };
}

export function ListTaxonomyEbayCharitiesItemToJSON(value?: ListTaxonomyEbayCharitiesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'charityOrgId': value.charityOrgId,
    'name': value.name,
    'missionStatement': value.missionStatement,
    'logoUrl': value.logoUrl,
    'website': value.website,
    'location': value.location,
    'registrationId': value.registrationId,
  };
}

