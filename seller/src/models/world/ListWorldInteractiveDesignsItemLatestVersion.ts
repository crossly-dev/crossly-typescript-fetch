import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldInteractiveDesignsItemLatestVersion {
  version: number;
  state: string;
  decisionNote?: string | null;
}

export function ListWorldInteractiveDesignsItemLatestVersionFromJSON(json: any): ListWorldInteractiveDesignsItemLatestVersion {
  return ListWorldInteractiveDesignsItemLatestVersionFromJSONTyped(json, false);
}

export function ListWorldInteractiveDesignsItemLatestVersionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldInteractiveDesignsItemLatestVersion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'state': json['state'],
    'decisionNote': !exists(json, 'decisionNote') ? undefined : json['decisionNote'],
  };
}

export function ListWorldInteractiveDesignsItemLatestVersionToJSON(value?: ListWorldInteractiveDesignsItemLatestVersion | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'state': value.state,
    'decisionNote': value.decisionNote,
  };
}

