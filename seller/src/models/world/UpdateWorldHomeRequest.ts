import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldHomeRequestDecor,
  UpdateWorldHomeRequestDecorFromJSON,
  UpdateWorldHomeRequestDecorFromJSONTyped,
  UpdateWorldHomeRequestDecorToJSON,
} from './UpdateWorldHomeRequestDecor.ts';

export interface UpdateWorldHomeRequest {
  privacy?: UpdateWorldHomeRequestPrivacyEnum;
  theme?: UpdateWorldHomeRequestThemeEnum;
  decor?: UpdateWorldHomeRequestDecor | null;
}

export enum UpdateWorldHomeRequestPrivacyEnum {
  Open = 'open',
  Friends = 'friends',
  Locked = 'locked'
}/**
*/
export enum UpdateWorldHomeRequestThemeEnum {
  Studio = 'studio',
  Noir = 'noir',
  Daylight = 'daylight',
  Vitrine = 'vitrine',
  Storybook = 'storybook'
}

export function UpdateWorldHomeRequestFromJSON(json: any): UpdateWorldHomeRequest {
  return UpdateWorldHomeRequestFromJSONTyped(json, false);
}

export function UpdateWorldHomeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'privacy': !exists(json, 'privacy') ? undefined : json['privacy'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'decor': !exists(json, 'decor') ? undefined : UpdateWorldHomeRequestDecorFromJSON(json['decor']),
  };
}

export function UpdateWorldHomeRequestToJSON(value?: UpdateWorldHomeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'privacy': value.privacy,
    'theme': value.theme,
    'decor': UpdateWorldHomeRequestDecorToJSON(value.decor),
  };
}

