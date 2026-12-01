import { exists, mapValues } from '../../runtime.ts';
export interface DeleteVaultMarketWidgetTokenResponse {
  revoked: number;
}

export function DeleteVaultMarketWidgetTokenResponseFromJSON(json: any): DeleteVaultMarketWidgetTokenResponse {
  return DeleteVaultMarketWidgetTokenResponseFromJSONTyped(json, false);
}

export function DeleteVaultMarketWidgetTokenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketWidgetTokenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'revoked': json['revoked'],
  };
}

export function DeleteVaultMarketWidgetTokenResponseToJSON(value?: DeleteVaultMarketWidgetTokenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'revoked': value.revoked,
  };
}

