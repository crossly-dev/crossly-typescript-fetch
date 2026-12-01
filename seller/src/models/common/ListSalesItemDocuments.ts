import { exists, mapValues } from '../../runtime.ts';
export interface ListSalesItemDocuments {
  url: string;
  name: string;
}

export function ListSalesItemDocumentsFromJSON(json: any): ListSalesItemDocuments {
  return ListSalesItemDocumentsFromJSONTyped(json, false);
}

export function ListSalesItemDocumentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSalesItemDocuments {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'name': json['name'],
  };
}

export function ListSalesItemDocumentsToJSON(value?: ListSalesItemDocuments | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'name': value.name,
  };
}

