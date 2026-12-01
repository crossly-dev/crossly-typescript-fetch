import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateShowroom2ResponseDataRoomLook,
  UpdateShowroom2ResponseDataRoomLookFromJSON,
  UpdateShowroom2ResponseDataRoomLookFromJSONTyped,
  UpdateShowroom2ResponseDataRoomLookToJSON,
} from './UpdateShowroom2ResponseDataRoomLook.ts';

export interface UpdateShowroom2ResponseDataRoom {
  name: string;
  size: UpdateShowroom2ResponseDataRoomSizeEnum;
  ceiling: number;
  look: UpdateShowroom2ResponseDataRoomLook;
  props: Array<{ [key: string]: any; }>;
}

export enum UpdateShowroom2ResponseDataRoomSizeEnum {
  Auto = 'auto',
  Compact = 'compact',
  Standard = 'standard',
  Large = 'large',
  Flagship = 'flagship'
}

export function UpdateShowroom2ResponseDataRoomFromJSON(json: any): UpdateShowroom2ResponseDataRoom {
  return UpdateShowroom2ResponseDataRoomFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataRoom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'size': json['size'],
    'ceiling': json['ceiling'],
    'look': UpdateShowroom2ResponseDataRoomLookFromJSON(json['look']),
    'props': json['props'],
  };
}

export function UpdateShowroom2ResponseDataRoomToJSON(value?: UpdateShowroom2ResponseDataRoom | null): any {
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
    'look': UpdateShowroom2ResponseDataRoomLookToJSON(value.look),
    'props': value.props,
  };
}

