import { exists, mapValues } from '../../runtime.ts';
export interface DeleteVaultMarketWidgetTokenByIdResponse {
  id: string;
  revoked: boolean;
}

export function DeleteVaultMarketWidgetTokenByIdResponseFromJSON(json: any): DeleteVaultMarketWidgetTokenByIdResponse {
  return DeleteVaultMarketWidgetTokenByIdResponseFromJSONTyped(json, false);
}

export function DeleteVaultMarketWidgetTokenByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketWidgetTokenByIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'revoked': json['revoked'],
  };
}

export function DeleteVaultMarketWidgetTokenByIdResponseToJSON(value?: DeleteVaultMarketWidgetTokenByIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'revoked': value.revoked,
  };
}

