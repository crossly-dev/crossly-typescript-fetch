import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultReceiptTokenConfirmResponseToken,
  CreateVaultReceiptTokenConfirmResponseTokenFromJSON,
  CreateVaultReceiptTokenConfirmResponseTokenFromJSONTyped,
  CreateVaultReceiptTokenConfirmResponseTokenToJSON,
} from './CreateVaultReceiptTokenConfirmResponseToken.ts';

export interface CreateVaultReceiptTokenConfirmResponse {
  token: CreateVaultReceiptTokenConfirmResponseToken;
  confirmed: boolean;
}

export function CreateVaultReceiptTokenConfirmResponseFromJSON(json: any): CreateVaultReceiptTokenConfirmResponse {
  return CreateVaultReceiptTokenConfirmResponseFromJSONTyped(json, false);
}

export function CreateVaultReceiptTokenConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenConfirmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': CreateVaultReceiptTokenConfirmResponseTokenFromJSON(json['token']),
    'confirmed': json['confirmed'],
  };
}

export function CreateVaultReceiptTokenConfirmResponseToJSON(value?: CreateVaultReceiptTokenConfirmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': CreateVaultReceiptTokenConfirmResponseTokenToJSON(value.token),
    'confirmed': value.confirmed,
  };
}

