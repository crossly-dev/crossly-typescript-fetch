import { exists, mapValues } from '../../runtime.ts';
export interface GetShowroomResponseDataRoomProps {
  model: string;
  position: Array<number>;
  rotationY?: number | null;
  scale?: number | null;
  itemId?: string | null;
}

export function GetShowroomResponseDataRoomPropsFromJSON(json: any): GetShowroomResponseDataRoomProps {
  return GetShowroomResponseDataRoomPropsFromJSONTyped(json, false);
}

export function GetShowroomResponseDataRoomPropsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomResponseDataRoomProps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'model': json['model'],
    'position': json['position'],
    'rotationY': !exists(json, 'rotationY') ? undefined : json['rotationY'],
    'scale': !exists(json, 'scale') ? undefined : json['scale'],
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
  };
}

export function GetShowroomResponseDataRoomPropsToJSON(value?: GetShowroomResponseDataRoomProps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'model': value.model,
    'position': value.position,
    'rotationY': value.rotationY,
    'scale': value.scale,
    'itemId': value.itemId,
  };
}

