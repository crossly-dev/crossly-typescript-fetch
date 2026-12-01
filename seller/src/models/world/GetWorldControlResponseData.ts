import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldControlResponseDataPrefs,
  GetWorldControlResponseDataPrefsFromJSON,
  GetWorldControlResponseDataPrefsFromJSONTyped,
  GetWorldControlResponseDataPrefsToJSON,
} from './GetWorldControlResponseDataPrefs.ts';

export interface GetWorldControlResponseData {
  prefs: GetWorldControlResponseDataPrefs;
  /**
   * Whether the first-time controls tutorial has been finished or skipped.
   */
  tutorialSeen: boolean;
}

export function GetWorldControlResponseDataFromJSON(json: any): GetWorldControlResponseData {
  return GetWorldControlResponseDataFromJSONTyped(json, false);
}

export function GetWorldControlResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldControlResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'prefs': GetWorldControlResponseDataPrefsFromJSON(json['prefs']),
    'tutorialSeen': json['tutorialSeen'],
  };
}

export function GetWorldControlResponseDataToJSON(value?: GetWorldControlResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'prefs': GetWorldControlResponseDataPrefsToJSON(value.prefs),
    'tutorialSeen': value.tutorialSeen,
  };
}

