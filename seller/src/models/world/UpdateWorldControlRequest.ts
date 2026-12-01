import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldControlRequest {
  prefs?: { [key: string]: any; };
  tutorialSeen?: boolean;
}

export function UpdateWorldControlRequestFromJSON(json: any): UpdateWorldControlRequest {
  return UpdateWorldControlRequestFromJSONTyped(json, false);
}

export function UpdateWorldControlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldControlRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'prefs': !exists(json, 'prefs') ? undefined : json['prefs'],
    'tutorialSeen': !exists(json, 'tutorialSeen') ? undefined : json['tutorialSeen'],
  };
}

export function UpdateWorldControlRequestToJSON(value?: UpdateWorldControlRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'prefs': value.prefs,
    'tutorialSeen': value.tutorialSeen,
  };
}

