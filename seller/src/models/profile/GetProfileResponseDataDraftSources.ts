import { exists, mapValues } from '../../runtime.ts';
export interface GetProfileResponseDataDraftSources {
  /**
   * One entry per (account, store-or-connection). Absent = default (own account: shown; team: hidden).
   */
  toggles: Array<{ [key: string]: any; }>;
}

export function GetProfileResponseDataDraftSourcesFromJSON(json: any): GetProfileResponseDataDraftSources {
  return GetProfileResponseDataDraftSourcesFromJSONTyped(json, false);
}

export function GetProfileResponseDataDraftSourcesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftSources {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'toggles': json['toggles'],
  };
}

export function GetProfileResponseDataDraftSourcesToJSON(value?: GetProfileResponseDataDraftSources | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'toggles': value.toggles,
  };
}

