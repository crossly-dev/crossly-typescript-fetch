import { exists, mapValues } from '../../runtime.ts';
import {
  GetAiRoutingResponseGroups,
  GetAiRoutingResponseGroupsFromJSON,
  GetAiRoutingResponseGroupsFromJSONTyped,
  GetAiRoutingResponseGroupsToJSON,
} from './GetAiRoutingResponseGroups.ts';
import {
  GetAiRoutingResponseImage,
  GetAiRoutingResponseImageFromJSON,
  GetAiRoutingResponseImageFromJSONTyped,
  GetAiRoutingResponseImageToJSON,
} from './GetAiRoutingResponseImage.ts';

export interface UpdateAiRoutingResponseRouting {
  groups: Array<GetAiRoutingResponseGroups>;
  image: GetAiRoutingResponseImage;
  /**
   * True when the store has at least one key.
   */
  configured: boolean;
}

export function UpdateAiRoutingResponseRoutingFromJSON(json: any): UpdateAiRoutingResponseRouting {
  return UpdateAiRoutingResponseRoutingFromJSONTyped(json, false);
}

export function UpdateAiRoutingResponseRoutingFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiRoutingResponseRouting {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'groups': ((json['groups'] as Array<any>).map(GetAiRoutingResponseGroupsFromJSON)),
    'image': GetAiRoutingResponseImageFromJSON(json['image']),
    'configured': json['configured'],
  };
}

export function UpdateAiRoutingResponseRoutingToJSON(value?: UpdateAiRoutingResponseRouting | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'groups': ((value.groups as Array<any>).map(GetAiRoutingResponseGroupsToJSON)),
    'image': GetAiRoutingResponseImageToJSON(value.image),
    'configured': value.configured,
  };
}

