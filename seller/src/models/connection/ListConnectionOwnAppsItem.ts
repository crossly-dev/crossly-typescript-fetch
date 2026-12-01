import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionOwnAppsItemParams,
  ListConnectionOwnAppsItemParamsFromJSON,
  ListConnectionOwnAppsItemParamsFromJSONTyped,
  ListConnectionOwnAppsItemParamsToJSON,
} from './ListConnectionOwnAppsItemParams.ts';
import {
  ListConnectionOwnAppsItemSecretParams,
  ListConnectionOwnAppsItemSecretParamsFromJSON,
  ListConnectionOwnAppsItemSecretParamsFromJSONTyped,
  ListConnectionOwnAppsItemSecretParamsToJSON,
} from './ListConnectionOwnAppsItemSecretParams.ts';

export interface ListConnectionOwnAppsItem {
  platform: string;
  label: string;
  /**
   * The card state: an own-app marketplace needs this app to connect; a connect one only may use it.
   */
  availability: ListConnectionOwnAppsItemAvailabilityEnum;
  secretRequired: boolean;
  where: string;
  note: string;
  /**
   * The redirect URI to register on the app; null when the provider takes it per request (Trade Me, eBid).
   */
  redirectUri?: string | null;
  params: Array<ListConnectionOwnAppsItemParams>;
  /**
   * Secret parameters: whether one is stored, never its value.
   */
  secretParams: Array<ListConnectionOwnAppsItemSecretParams>;
  savedClientId?: string | null;
  verifiedAt?: Date | null;
  updatedAt?: Date | null;
}

export enum ListConnectionOwnAppsItemAvailabilityEnum {
  Connect = 'connect',
  OwnApp = 'own_app',
  ComingSoon = 'coming_soon'
}

export function ListConnectionOwnAppsItemFromJSON(json: any): ListConnectionOwnAppsItem {
  return ListConnectionOwnAppsItemFromJSONTyped(json, false);
}

export function ListConnectionOwnAppsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionOwnAppsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'label': json['label'],
    'availability': json['availability'],
    'secretRequired': json['secretRequired'],
    'where': json['where'],
    'note': json['note'],
    'redirectUri': !exists(json, 'redirectUri') ? undefined : json['redirectUri'],
    'params': ((json['params'] as Array<any>).map(ListConnectionOwnAppsItemParamsFromJSON)),
    'secretParams': ((json['secretParams'] as Array<any>).map(ListConnectionOwnAppsItemSecretParamsFromJSON)),
    'savedClientId': !exists(json, 'savedClientId') ? undefined : json['savedClientId'],
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : (json['verifiedAt'] === null ? null : new Date(json['verifiedAt'])),
    'updatedAt': !exists(json, 'updatedAt') ? undefined : (json['updatedAt'] === null ? null : new Date(json['updatedAt'])),
  };
}

export function ListConnectionOwnAppsItemToJSON(value?: ListConnectionOwnAppsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'label': value.label,
    'availability': value.availability,
    'secretRequired': value.secretRequired,
    'where': value.where,
    'note': value.note,
    'redirectUri': value.redirectUri,
    'params': ((value.params as Array<any>).map(ListConnectionOwnAppsItemParamsToJSON)),
    'secretParams': ((value.secretParams as Array<any>).map(ListConnectionOwnAppsItemSecretParamsToJSON)),
    'savedClientId': value.savedClientId,
    'verifiedAt': value.verifiedAt === undefined ? undefined : (value.verifiedAt === null ? null : value.verifiedAt.toISOString()),
    'updatedAt': value.updatedAt === undefined ? undefined : (value.updatedAt === null ? null : value.updatedAt.toISOString()),
  };
}

