import { exists, mapValues } from '../../runtime.ts';
export interface GetAiStatusResponseOneOfActions {
  id: string;
  label: string;
  description: string;
  capability: GetAiStatusResponseOneOfActionsCapabilityEnum;
  section: GetAiStatusResponseOneOfActionsSectionEnum;
  enabled: boolean;
  resolvedProvider?: string | null;
}

export enum GetAiStatusResponseOneOfActionsCapabilityEnum {
  Text = 'text',
  Vision = 'vision'
}/**
*/
export enum GetAiStatusResponseOneOfActionsSectionEnum {
  Listing = 'listing',
  Photo = 'photo',
  Magic = 'magic',
  Support = 'support'
}

export function GetAiStatusResponseOneOfActionsFromJSON(json: any): GetAiStatusResponseOneOfActions {
  return GetAiStatusResponseOneOfActionsFromJSONTyped(json, false);
}

export function GetAiStatusResponseOneOfActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiStatusResponseOneOfActions {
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
    'resolvedProvider': !exists(json, 'resolvedProvider') ? undefined : json['resolvedProvider'],
  };
}

export function GetAiStatusResponseOneOfActionsToJSON(value?: GetAiStatusResponseOneOfActions | null): any {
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
    'resolvedProvider': value.resolvedProvider,
  };
}

