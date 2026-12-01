import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultReceiptTokenConfirmResponseToken,
  CreateVaultReceiptTokenConfirmResponseTokenFromJSON,
  CreateVaultReceiptTokenConfirmResponseTokenFromJSONTyped,
  CreateVaultReceiptTokenConfirmResponseTokenToJSON,
} from './CreateVaultReceiptTokenConfirmResponseToken.ts';
import {
  GetVaultReceiptTokenResponseEvents,
  GetVaultReceiptTokenResponseEventsFromJSON,
  GetVaultReceiptTokenResponseEventsFromJSONTyped,
  GetVaultReceiptTokenResponseEventsToJSON,
} from './GetVaultReceiptTokenResponseEvents.ts';

export interface GetVaultReceiptTokenResponse {
  token: CreateVaultReceiptTokenConfirmResponseToken;
  events: Array<GetVaultReceiptTokenResponseEvents>;
}

export function GetVaultReceiptTokenResponseFromJSON(json: any): GetVaultReceiptTokenResponse {
  return GetVaultReceiptTokenResponseFromJSONTyped(json, false);
}

export function GetVaultReceiptTokenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptTokenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': CreateVaultReceiptTokenConfirmResponseTokenFromJSON(json['token']),
    'events': ((json['events'] as Array<any>).map(GetVaultReceiptTokenResponseEventsFromJSON)),
  };
}

export function GetVaultReceiptTokenResponseToJSON(value?: GetVaultReceiptTokenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': CreateVaultReceiptTokenConfirmResponseTokenToJSON(value.token),
    'events': ((value.events as Array<any>).map(GetVaultReceiptTokenResponseEventsToJSON)),
  };
}

