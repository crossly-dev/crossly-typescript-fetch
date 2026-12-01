import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerRegistrySearchItem {
  token: string;
  title: string;
  kind: string;
  eventDate?: string | null;
  registrantName: string;
}

export function ListBuyerRegistrySearchItemFromJSON(json: any): ListBuyerRegistrySearchItem {
  return ListBuyerRegistrySearchItemFromJSONTyped(json, false);
}

export function ListBuyerRegistrySearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerRegistrySearchItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': json['token'],
    'title': json['title'],
    'kind': json['kind'],
    'eventDate': !exists(json, 'eventDate') ? undefined : json['eventDate'],
    'registrantName': json['registrantName'],
  };
}

export function ListBuyerRegistrySearchItemToJSON(value?: ListBuyerRegistrySearchItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': value.token,
    'title': value.title,
    'kind': value.kind,
    'eventDate': value.eventDate,
    'registrantName': value.registrantName,
  };
}

