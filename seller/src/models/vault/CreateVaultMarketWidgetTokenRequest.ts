import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketWidgetTokenRequest {
  /**
   * What the phone calls itself ("iPhone 15", "Pixel 8"): only shown back to the person.
   */
  deviceName: string;
  /**
   * A random id the app keeps per install, so minting again on the same phone replaces its token.
   */
  installId: string;
}

export function CreateVaultMarketWidgetTokenRequestFromJSON(json: any): CreateVaultMarketWidgetTokenRequest {
  return CreateVaultMarketWidgetTokenRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketWidgetTokenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketWidgetTokenRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deviceName': json['deviceName'],
    'installId': json['installId'],
  };
}

export function CreateVaultMarketWidgetTokenRequestToJSON(value?: CreateVaultMarketWidgetTokenRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deviceName': value.deviceName,
    'installId': value.installId,
  };
}

