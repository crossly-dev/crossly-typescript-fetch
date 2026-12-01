import { exists, mapValues } from '../../runtime.ts';
export interface DeleteVaultMarketPriceWidgetResponse {
  id: string;
  archived: boolean;
}

export function DeleteVaultMarketPriceWidgetResponseFromJSON(json: any): DeleteVaultMarketPriceWidgetResponse {
  return DeleteVaultMarketPriceWidgetResponseFromJSONTyped(json, false);
}

export function DeleteVaultMarketPriceWidgetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketPriceWidgetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'archived': json['archived'],
  };
}

export function DeleteVaultMarketPriceWidgetResponseToJSON(value?: DeleteVaultMarketPriceWidgetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'archived': value.archived,
  };
}

