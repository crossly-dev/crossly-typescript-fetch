import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketAlertPrefTestResponsePlan {
  email: CreateVaultMarketAlertPrefTestResponsePlanEmailEnum;
  push: CreateVaultMarketAlertPrefTestResponsePlanPushEnum;
  telegram: CreateVaultMarketAlertPrefTestResponsePlanTelegramEnum;
  webhook: CreateVaultMarketAlertPrefTestResponsePlanWebhookEnum;
  terminal: CreateVaultMarketAlertPrefTestResponsePlanTerminalEnum;
}

export enum CreateVaultMarketAlertPrefTestResponsePlanEmailEnum {
  Off = 'off',
  Unavailable = 'unavailable',
  Send = 'send',
  Quiet = 'quiet'
}/**
*/
export enum CreateVaultMarketAlertPrefTestResponsePlanPushEnum {
  Off = 'off',
  Unavailable = 'unavailable',
  Send = 'send',
  Quiet = 'quiet'
}/**
*/
export enum CreateVaultMarketAlertPrefTestResponsePlanTelegramEnum {
  Off = 'off',
  Unavailable = 'unavailable',
  Send = 'send',
  Quiet = 'quiet'
}/**
*/
export enum CreateVaultMarketAlertPrefTestResponsePlanWebhookEnum {
  Off = 'off',
  Unavailable = 'unavailable',
  Send = 'send',
  Quiet = 'quiet'
}/**
*/
export enum CreateVaultMarketAlertPrefTestResponsePlanTerminalEnum {
  Off = 'off',
  Unavailable = 'unavailable',
  Send = 'send',
  Quiet = 'quiet'
}

export function CreateVaultMarketAlertPrefTestResponsePlanFromJSON(json: any): CreateVaultMarketAlertPrefTestResponsePlan {
  return CreateVaultMarketAlertPrefTestResponsePlanFromJSONTyped(json, false);
}

export function CreateVaultMarketAlertPrefTestResponsePlanFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAlertPrefTestResponsePlan {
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

export function CreateVaultMarketAlertPrefTestResponsePlanToJSON(value?: CreateVaultMarketAlertPrefTestResponsePlan | null): any {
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

