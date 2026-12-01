import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialPublicResponseDataProfileContainers {
  /**
   * Stable key. Persisted on every placement — never renamed.
   */
  key: string;
  /**
   * What the seller calls it. "Page 3", "Case", "Long box".
   */
  label: string;
  /**
   * Which hand-authored mesh renders this container. A small closed set — the
   * art budget lives here and nowhere else.
   */
  model: string;
  /**
   * Outer bounds, for packing containers into a room.
   */
  size: { [key: string]: any; };
  /**
   * Which face is open. Defaults to `front` where omitted.
   */
  access?: GetSpatialPublicResponseDataProfileContainersAccessEnum;
  slots: { [key: string]: any; };
  /**
   * Shop shelving, not storage: an underfilled unit faces its stock out across
   * centred rows (solve.ts `faceOutSlots`) instead of crowding the top boards
   * and leaving the rest bare (and drops its dividers: a shelf has none to draw).
   * Grid layouts only; a unit holding a pin keeps its slots, because that was
   * placed on purpose.
   */
  faceOut?: boolean | null;
}

export enum GetSpatialPublicResponseDataProfileContainersAccessEnum {
  Surface = 'surface',
  Top = 'top',
  Front = 'front'
}

export function GetSpatialPublicResponseDataProfileContainersFromJSON(json: any): GetSpatialPublicResponseDataProfileContainers {
  return GetSpatialPublicResponseDataProfileContainersFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataProfileContainersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataProfileContainers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'model': json['model'],
    'size': json['size'],
    'access': !exists(json, 'access') ? undefined : json['access'],
    'slots': json['slots'],
    'faceOut': !exists(json, 'faceOut') ? undefined : json['faceOut'],
  };
}

export function GetSpatialPublicResponseDataProfileContainersToJSON(value?: GetSpatialPublicResponseDataProfileContainers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'model': value.model,
    'size': value.size,
    'access': value.access,
    'slots': value.slots,
    'faceOut': value.faceOut,
  };
}

