import { exists, mapValues } from '../../runtime.ts';
export interface UpdateShowroom2ResponseResults {
  op: UpdateShowroom2ResponseResultsOpEnum;
  changed: boolean;
  /**
   * fill: items pinned; sort: items re-pinned.
   */
  placed?: number | null;
  /**
   * fill: matches that found no free slot; update_fixture: pins dropped.
   */
  skipped?: number | null;
}

export enum UpdateShowroom2ResponseResultsOpEnum {
  Sort = 'sort',
  Fill = 'fill',
  Move = 'move',
  Remove = 'remove',
  Place = 'place',
  Clear = 'clear',
  AddFixture = 'add_fixture',
  UpdateFixture = 'update_fixture',
  RemoveFixture = 'remove_fixture',
  SetRoom = 'set_room',
  SetSettings = 'set_settings'
}

export function UpdateShowroom2ResponseResultsFromJSON(json: any): UpdateShowroom2ResponseResults {
  return UpdateShowroom2ResponseResultsFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'op': json['op'],
    'changed': json['changed'],
    'placed': !exists(json, 'placed') ? undefined : json['placed'],
    'skipped': !exists(json, 'skipped') ? undefined : json['skipped'],
  };
}

export function UpdateShowroom2ResponseResultsToJSON(value?: UpdateShowroom2ResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'op': value.op,
    'changed': value.changed,
    'placed': value.placed,
    'skipped': value.skipped,
  };
}

