import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAlertPrefResponseMatrixFill {
  email: boolean;
  push: boolean;
  telegram: boolean;
  webhook: boolean;
  terminal: boolean;
}

export function GetVaultMarketAlertPrefResponseMatrixFillFromJSON(json: any): GetVaultMarketAlertPrefResponseMatrixFill {
  return GetVaultMarketAlertPrefResponseMatrixFillFromJSONTyped(json, false);
}

export function GetVaultMarketAlertPrefResponseMatrixFillFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAlertPrefResponseMatrixFill {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'email': json['email'],
    'push': json['push'],
    'telegram': json['telegram'],
    'webhook': json['webhook'],
    'terminal': json['terminal'],
  };
}

export function GetVaultMarketAlertPrefResponseMatrixFillToJSON(value?: GetVaultMarketAlertPrefResponseMatrixFill | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'email': value.email,
    'push': value.push,
    'telegram': value.telegram,
    'webhook': value.webhook,
    'terminal': value.terminal,
  };
}

