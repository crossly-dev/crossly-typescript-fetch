import { exists, mapValues } from '../../runtime.ts';
/**
 * The interactive piece it hosts, where it stands; null for Price Guess and an empty cabinet.
 */
export interface GetWorldArcadeResponseDataCabinetsPiece {
  model: string;
  position: Array<number>;
  rotationY: number;
}

export function GetWorldArcadeResponseDataCabinetsPieceFromJSON(json: any): GetWorldArcadeResponseDataCabinetsPiece {
  return GetWorldArcadeResponseDataCabinetsPieceFromJSONTyped(json, false);
}

export function GetWorldArcadeResponseDataCabinetsPieceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldArcadeResponseDataCabinetsPiece {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'model': json['model'],
    'position': json['position'],
    'rotationY': json['rotationY'],
  };
}

export function GetWorldArcadeResponseDataCabinetsPieceToJSON(value?: GetWorldArcadeResponseDataCabinetsPiece | null): any {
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
  };
}

