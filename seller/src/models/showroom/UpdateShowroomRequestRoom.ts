import { exists, mapValues } from '../../runtime.ts';
import {
  GetShowroomResponseDataRoomProps,
  GetShowroomResponseDataRoomPropsFromJSON,
  GetShowroomResponseDataRoomPropsFromJSONTyped,
  GetShowroomResponseDataRoomPropsToJSON,
} from './GetShowroomResponseDataRoomProps.ts';
import {
  UpdateShowroomRequestRoomLook,
  UpdateShowroomRequestRoomLookFromJSON,
  UpdateShowroomRequestRoomLookFromJSONTyped,
  UpdateShowroomRequestRoomLookToJSON,
} from './UpdateShowroomRequestRoomLook.ts';

export interface UpdateShowroomRequestRoom {
  name: string;
  size: UpdateShowroomRequestRoomSizeEnum;
  ceiling: number;
  look: UpdateShowroomRequestRoomLook;
  props: Array<GetShowroomResponseDataRoomProps>;
}

export enum UpdateShowroomRequestRoomSizeEnum {
  Auto = 'auto',
  Compact = 'compact',
  Standard = 'standard',
  Large = 'large',
  Flagship = 'flagship'
}

export function UpdateShowroomRequestRoomFromJSON(json: any): UpdateShowroomRequestRoom {
  return UpdateShowroomRequestRoomFromJSONTyped(json, false);
}

export function UpdateShowroomRequestRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroomRequestRoom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'size': json['size'],
    'ceiling': json['ceiling'],
    'look': UpdateShowroomRequestRoomLookFromJSON(json['look']),
    'props': ((json['props'] as Array<any>).map(GetShowroomResponseDataRoomPropsFromJSON)),
  };
}

export function UpdateShowroomRequestRoomToJSON(value?: UpdateShowroomRequestRoom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'size': value.size,
    'ceiling': value.ceiling,
    'look': UpdateShowroomRequestRoomLookToJSON(value.look),
    'props': ((value.props as Array<any>).map(GetShowroomResponseDataRoomPropsToJSON)),
  };
}

