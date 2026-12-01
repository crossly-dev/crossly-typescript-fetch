import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldCapabilityDeclarationsItemCapabilities {
  kind: ListWorldCapabilityDeclarationsItemCapabilitiesKindEnum;
  params: { [key: string]: any; };
  summary: string;
}

export enum ListWorldCapabilityDeclarationsItemCapabilitiesKindEnum {
  Portal = 'portal',
  Interactive = 'interactive',
  Place = 'place',
  Display = 'display',
  Badge = 'badge',
  Perk = 'perk',
  Wear = 'wear',
  Emote = 'emote',
  RoomTheme = 'room_theme',
  Pet = 'pet',
  Gate = 'gate',
  Quest = 'quest',
  GamePass = 'game_pass'
}

export function ListWorldCapabilityDeclarationsItemCapabilitiesFromJSON(json: any): ListWorldCapabilityDeclarationsItemCapabilities {
  return ListWorldCapabilityDeclarationsItemCapabilitiesFromJSONTyped(json, false);
}

export function ListWorldCapabilityDeclarationsItemCapabilitiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCapabilityDeclarationsItemCapabilities {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'params': json['params'],
    'summary': json['summary'],
  };
}

export function ListWorldCapabilityDeclarationsItemCapabilitiesToJSON(value?: ListWorldCapabilityDeclarationsItemCapabilities | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'params': value.params,
    'summary': value.summary,
  };
}

