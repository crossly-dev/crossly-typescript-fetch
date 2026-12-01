import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketOptionComboRequestLegs,
  CreateVaultMarketOptionComboRequestLegsFromJSON,
  CreateVaultMarketOptionComboRequestLegsFromJSONTyped,
  CreateVaultMarketOptionComboRequestLegsToJSON,
} from './CreateVaultMarketOptionComboRequestLegs.ts';

export interface CreateVaultMarketOptionComboRequest {
  legs: Array<CreateVaultMarketOptionComboRequestLegs>;
  quantity: number;
  limitNetCents: number;
  strategy?: CreateVaultMarketOptionComboRequestStrategyEnum;
  tif?: CreateVaultMarketOptionComboRequestTifEnum;
  expiresAt?: string | null;
  postOnly?: boolean;
  clientOrderId?: string | null;
  subaccountId?: string | null;
}

export enum CreateVaultMarketOptionComboRequestStrategyEnum {
  Custom = 'custom',
  Vertical = 'vertical',
  Calendar = 'calendar',
  Diagonal = 'diagonal',
  Straddle = 'straddle',
  Strangle = 'strangle',
  Butterfly = 'butterfly',
  IronCondor = 'iron_condor',
  Collar = 'collar',
  Roll = 'roll'
}/**
*/
export enum CreateVaultMarketOptionComboRequestTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}

export function CreateVaultMarketOptionComboRequestFromJSON(json: any): CreateVaultMarketOptionComboRequest {
  return CreateVaultMarketOptionComboRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionComboRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionComboRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'legs': ((json['legs'] as Array<any>).map(CreateVaultMarketOptionComboRequestLegsFromJSON)),
    'quantity': json['quantity'],
    'limitNetCents': json['limitNetCents'],
    'strategy': !exists(json, 'strategy') ? undefined : json['strategy'],
    'tif': !exists(json, 'tif') ? undefined : json['tif'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'postOnly': !exists(json, 'postOnly') ? undefined : json['postOnly'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
  };
}

export function CreateVaultMarketOptionComboRequestToJSON(value?: CreateVaultMarketOptionComboRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'legs': ((value.legs as Array<any>).map(CreateVaultMarketOptionComboRequestLegsToJSON)),
    'quantity': value.quantity,
    'limitNetCents': value.limitNetCents,
    'strategy': value.strategy,
    'tif': value.tif,
    'expiresAt': value.expiresAt,
    'postOnly': value.postOnly,
    'clientOrderId': value.clientOrderId,
    'subaccountId': value.subaccountId,
  };
}

