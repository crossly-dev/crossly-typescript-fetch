import { exists, mapValues } from '../../runtime.ts';
export interface GetGameHuntBuildResponseDataDocObjects {
  id: string;
  kind: GetGameHuntBuildResponseDataDocObjectsKindEnum;
  position: Array<number>;
  rotationY: number;
  props: { [key: string]: any; };
}

export enum GetGameHuntBuildResponseDataDocObjectsKindEnum {
  Coin = 'coin',
  Clue = 'clue'
}

export function GetGameHuntBuildResponseDataDocObjectsFromJSON(json: any): GetGameHuntBuildResponseDataDocObjects {
  return GetGameHuntBuildResponseDataDocObjectsFromJSONTyped(json, false);
}

export function GetGameHuntBuildResponseDataDocObjectsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponseDataDocObjects {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'position': json['position'],
    'rotationY': json['rotationY'],
    'props': json['props'],
  };
}

export function GetGameHuntBuildResponseDataDocObjectsToJSON(value?: GetGameHuntBuildResponseDataDocObjects | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'position': value.position,
    'rotationY': value.rotationY,
    'props': value.props,
  };
}

