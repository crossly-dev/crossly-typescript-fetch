import { exists, mapValues } from '../../runtime.ts';
export interface ListToolboxMineItemLatestVersion {
  number: number;
  reviewState: string;
  reviewNote?: string | null;
}

export function ListToolboxMineItemLatestVersionFromJSON(json: any): ListToolboxMineItemLatestVersion {
  return ListToolboxMineItemLatestVersionFromJSONTyped(json, false);
}

export function ListToolboxMineItemLatestVersionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxMineItemLatestVersion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'number': json['number'],
    'reviewState': json['reviewState'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
  };
}

export function ListToolboxMineItemLatestVersionToJSON(value?: ListToolboxMineItemLatestVersion | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'number': value.number,
    'reviewState': value.reviewState,
    'reviewNote': value.reviewNote,
  };
}

