import { exists, mapValues } from '../../runtime.ts';
import {
  GetHomeResponseRoomFloor,
  GetHomeResponseRoomFloorFromJSON,
  GetHomeResponseRoomFloorFromJSONTyped,
  GetHomeResponseRoomFloorToJSON,
} from '../home/GetHomeResponseRoomFloor.ts';
import {
  GetWorldSpaceResponseDataLayoutProps,
  GetWorldSpaceResponseDataLayoutPropsFromJSON,
  GetWorldSpaceResponseDataLayoutPropsFromJSONTyped,
  GetWorldSpaceResponseDataLayoutPropsToJSON,
} from './GetWorldSpaceResponseDataLayoutProps.ts';

export interface GetWorldSpaceResponseDataLayout {
  floor: GetHomeResponseRoomFloor;
  /**
   * Where you arrive, and what you look at.
   */
  spawn: Array<number>;
  target: Array<number>;
  props: Array<GetWorldSpaceResponseDataLayoutProps>;
  /**
   * Where trade tables and card tables stand in this venue.
   */
  tableSpots: Array<Array<number>>;
  /**
   * The events board, by the way in.
   */
  board: Array<number>;
  /**
   * The venue's interactive pieces (interactive-objects.ts): live for
   * everybody in the Space, its presence slug the place, the host the owner
   * (who may wipe their state). Drawn and checked from this same list, so
   * the api and both clients agree where each one stands.
   */
  interactive: Array<GetWorldSpaceResponseDataLayoutProps>;
}

export function GetWorldSpaceResponseDataLayoutFromJSON(json: any): GetWorldSpaceResponseDataLayout {
  return GetWorldSpaceResponseDataLayoutFromJSONTyped(json, false);
}

export function GetWorldSpaceResponseDataLayoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceResponseDataLayout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'floor': GetHomeResponseRoomFloorFromJSON(json['floor']),
    'spawn': json['spawn'],
    'target': json['target'],
    'props': ((json['props'] as Array<any>).map(GetWorldSpaceResponseDataLayoutPropsFromJSON)),
    'tableSpots': json['tableSpots'],
    'board': json['board'],
    'interactive': ((json['interactive'] as Array<any>).map(GetWorldSpaceResponseDataLayoutPropsFromJSON)),
  };
}

export function GetWorldSpaceResponseDataLayoutToJSON(value?: GetWorldSpaceResponseDataLayout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'floor': GetHomeResponseRoomFloorToJSON(value.floor),
    'spawn': value.spawn,
    'target': value.target,
    'props': ((value.props as Array<any>).map(GetWorldSpaceResponseDataLayoutPropsToJSON)),
    'tableSpots': value.tableSpots,
    'board': value.board,
    'interactive': ((value.interactive as Array<any>).map(GetWorldSpaceResponseDataLayoutPropsToJSON)),
  };
}

