import { exists, mapValues } from '../../runtime.ts';
export interface GetAiStatusResponseOneOf1Actions {
  id: string;
  label: string;
  description: string;
  capability: GetAiStatusResponseOneOf1ActionsCapabilityEnum;
  section: GetAiStatusResponseOneOf1ActionsSectionEnum;
  enabled: boolean;
  primary: string;
  fallbacks: Array<string>;
  resolvedProvider?: string | null;
  tried: Array<{ [key: string]: any; }>;
}

export enum GetAiStatusResponseOneOf1ActionsCapabilityEnum {
  Text = 'text',
  Vision = 'vision'
}/**
*/
export enum GetAiStatusResponseOneOf1ActionsSectionEnum {
  Listing = 'listing',
  Photo = 'photo',
  Magic = 'magic',
  Support = 'support'
}

export function GetAiStatusResponseOneOf1ActionsFromJSON(json: any): GetAiStatusResponseOneOf1Actions {
  return GetAiStatusResponseOneOf1ActionsFromJSONTyped(json, false);
}

export function GetAiStatusResponseOneOf1ActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiStatusResponseOneOf1Actions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'description': json['description'],
    'capability': json['capability'],
    'section': json['section'],
    'enabled': json['enabled'],
    'primary': json['primary'],
    'fallbacks': json['fallbacks'],
    'resolvedProvider': !exists(json, 'resolvedProvider') ? undefined : json['resolvedProvider'],
    'tried': json['tried'],
  };
}

export function GetAiStatusResponseOneOf1ActionsToJSON(value?: GetAiStatusResponseOneOf1Actions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'description': value.description,
    'capability': value.capability,
    'section': value.section,
    'enabled': value.enabled,
    'primary': value.primary,
    'fallbacks': value.fallbacks,
    'resolvedProvider': value.resolvedProvider,
    'tried': value.tried,
  };
}

