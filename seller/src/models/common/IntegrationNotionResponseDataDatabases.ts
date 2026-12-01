import { exists, mapValues } from '../../runtime.ts';
export interface IntegrationNotionResponseDataDatabases {
  kind: IntegrationNotionResponseDataDatabasesKindEnum;
  title: string;
  databaseId: string;
  url: string;
}

export enum IntegrationNotionResponseDataDatabasesKindEnum {
  Sales = 'sales',
  Listings = 'listings',
  Inventory = 'inventory'
}

export function IntegrationNotionResponseDataDatabasesFromJSON(json: any): IntegrationNotionResponseDataDatabases {
  return IntegrationNotionResponseDataDatabasesFromJSONTyped(json, false);
}

export function IntegrationNotionResponseDataDatabasesFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponseDataDatabases {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'title': json['title'],
    'databaseId': json['databaseId'],
    'url': json['url'],
  };
}

export function IntegrationNotionResponseDataDatabasesToJSON(value?: IntegrationNotionResponseDataDatabases | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'title': value.title,
    'databaseId': value.databaseId,
    'url': value.url,
  };
}

