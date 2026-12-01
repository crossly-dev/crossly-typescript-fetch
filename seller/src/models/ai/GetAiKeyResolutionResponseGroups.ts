import { exists, mapValues } from '../../runtime.ts';
export interface GetAiKeyResolutionResponseGroups {
  id: GetAiKeyResolutionResponseGroupsIdEnum;
  label: string;
}

export enum GetAiKeyResolutionResponseGroupsIdEnum {
  Listing = 'listing',
  Photo = 'photo',
  Magic = 'magic',
  Support = 'support',
  Workflows = 'workflows',
  Images = 'images',
  Creator = 'creator',
  Marketing = 'marketing'
}

export function GetAiKeyResolutionResponseGroupsFromJSON(json: any): GetAiKeyResolutionResponseGroups {
  return GetAiKeyResolutionResponseGroupsFromJSONTyped(json, false);
}

export function GetAiKeyResolutionResponseGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiKeyResolutionResponseGroups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
  };
}

export function GetAiKeyResolutionResponseGroupsToJSON(value?: GetAiKeyResolutionResponseGroups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
  };
}

