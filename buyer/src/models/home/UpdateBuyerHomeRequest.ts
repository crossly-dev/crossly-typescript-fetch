import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBuyerHomeRequestDecor,
  UpdateBuyerHomeRequestDecorFromJSON,
  UpdateBuyerHomeRequestDecorFromJSONTyped,
  UpdateBuyerHomeRequestDecorToJSON,
} from './UpdateBuyerHomeRequestDecor.ts';

export interface UpdateBuyerHomeRequest {
  privacy?: UpdateBuyerHomeRequestPrivacyEnum;
  theme?: UpdateBuyerHomeRequestThemeEnum;
  decor?: UpdateBuyerHomeRequestDecor | null;
  vaultWallValues?: boolean;
}

export enum UpdateBuyerHomeRequestPrivacyEnum {
  Open = 'open',
  Friends = 'friends',
  Locked = 'locked'
}/**
*/
export enum UpdateBuyerHomeRequestThemeEnum {
  Studio = 'studio',
  Noir = 'noir',
  Daylight = 'daylight',
  Vitrine = 'vitrine',
  Storybook = 'storybook'
}

export function UpdateBuyerHomeRequestFromJSON(json: any): UpdateBuyerHomeRequest {
  return UpdateBuyerHomeRequestFromJSONTyped(json, false);
}

export function UpdateBuyerHomeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'privacy': !exists(json, 'privacy') ? undefined : json['privacy'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'decor': !exists(json, 'decor') ? undefined : UpdateBuyerHomeRequestDecorFromJSON(json['decor']),
    'vaultWallValues': !exists(json, 'vaultWallValues') ? undefined : json['vaultWallValues'],
  };
}

export function UpdateBuyerHomeRequestToJSON(value?: UpdateBuyerHomeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'privacy': value.privacy,
    'theme': value.theme,
    'decor': UpdateBuyerHomeRequestDecorToJSON(value.decor),
    'vaultWallValues': value.vaultWallValues,
  };
}

