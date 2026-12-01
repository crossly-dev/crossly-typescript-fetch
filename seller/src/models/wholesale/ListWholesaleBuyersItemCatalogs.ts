import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleBuyersItemCatalogs {
  catalogId: string;
  name: string;
  grantId: string;
}

export function ListWholesaleBuyersItemCatalogsFromJSON(json: any): ListWholesaleBuyersItemCatalogs {
  return ListWholesaleBuyersItemCatalogsFromJSONTyped(json, false);
}

export function ListWholesaleBuyersItemCatalogsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleBuyersItemCatalogs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'catalogId': json['catalogId'],
    'name': json['name'],
    'grantId': json['grantId'],
  };
}

export function ListWholesaleBuyersItemCatalogsToJSON(value?: ListWholesaleBuyersItemCatalogs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'catalogId': value.catalogId,
    'name': value.name,
    'grantId': value.grantId,
  };
}

