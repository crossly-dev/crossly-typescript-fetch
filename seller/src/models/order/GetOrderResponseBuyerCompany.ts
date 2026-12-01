import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderResponseBuyerCompany {
  id?: string | null;
  name: string;
}

export function GetOrderResponseBuyerCompanyFromJSON(json: any): GetOrderResponseBuyerCompany {
  return GetOrderResponseBuyerCompanyFromJSONTyped(json, false);
}

export function GetOrderResponseBuyerCompanyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderResponseBuyerCompany {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'name': json['name'],
  };
}

export function GetOrderResponseBuyerCompanyToJSON(value?: GetOrderResponseBuyerCompany | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
  };
}

