import { exists, mapValues } from '../../runtime.ts';
export interface DeleteVaultMarketOpeningWaitlistResponse {
  left: boolean;
}

export function DeleteVaultMarketOpeningWaitlistResponseFromJSON(json: any): DeleteVaultMarketOpeningWaitlistResponse {
  return DeleteVaultMarketOpeningWaitlistResponseFromJSONTyped(json, false);
}

export function DeleteVaultMarketOpeningWaitlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketOpeningWaitlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'left': json['left'],
  };
}

export function DeleteVaultMarketOpeningWaitlistResponseToJSON(value?: DeleteVaultMarketOpeningWaitlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'left': value.left,
  };
}

