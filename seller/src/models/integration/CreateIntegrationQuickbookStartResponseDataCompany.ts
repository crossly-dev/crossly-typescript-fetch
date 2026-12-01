import { exists, mapValues } from '../../runtime.ts';
export interface CreateIntegrationQuickbookStartResponseDataCompany {
  realmId: string;
  name?: string | null;
  /**
   * ISO country of the company ("US", "CA", "GB", "AU").
   */
  country?: string | null;
  homeCurrency?: string | null;
  multiCurrency: boolean;
}

export function CreateIntegrationQuickbookStartResponseDataCompanyFromJSON(json: any): CreateIntegrationQuickbookStartResponseDataCompany {
  return CreateIntegrationQuickbookStartResponseDataCompanyFromJSONTyped(json, false);
}

export function CreateIntegrationQuickbookStartResponseDataCompanyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponseDataCompany {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'realmId': json['realmId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'country': !exists(json, 'country') ? undefined : json['country'],
    'homeCurrency': !exists(json, 'homeCurrency') ? undefined : json['homeCurrency'],
    'multiCurrency': json['multiCurrency'],
  };
}

export function CreateIntegrationQuickbookStartResponseDataCompanyToJSON(value?: CreateIntegrationQuickbookStartResponseDataCompany | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'realmId': value.realmId,
    'name': value.name,
    'country': value.country,
    'homeCurrency': value.homeCurrency,
    'multiCurrency': value.multiCurrency,
  };
}

