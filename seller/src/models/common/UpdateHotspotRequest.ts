import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateHotspotRequestSpots,
  UpdateHotspotRequestSpotsFromJSON,
  UpdateHotspotRequestSpotsFromJSONTyped,
  UpdateHotspotRequestSpotsToJSON,
} from './UpdateHotspotRequestSpots.ts';

export interface UpdateHotspotRequest {
  targetType: UpdateHotspotRequestTargetTypeEnum;
  targetId: string;
  spots: Array<UpdateHotspotRequestSpots>;
}

export enum UpdateHotspotRequestTargetTypeEnum {
  Story = 'story',
  Collection = 'collection',
  StoryV1 = 'story_v1'
}

export function UpdateHotspotRequestFromJSON(json: any): UpdateHotspotRequest {
  return UpdateHotspotRequestFromJSONTyped(json, false);
}

export function UpdateHotspotRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateHotspotRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'targetType': json['targetType'],
    'targetId': json['targetId'],
    'spots': ((json['spots'] as Array<any>).map(UpdateHotspotRequestSpotsFromJSON)),
  };
}

export function UpdateHotspotRequestToJSON(value?: UpdateHotspotRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'targetType': value.targetType,
    'targetId': value.targetId,
    'spots': ((value.spots as Array<any>).map(UpdateHotspotRequestSpotsToJSON)),
  };
}

