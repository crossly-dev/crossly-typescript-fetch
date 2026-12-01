import { exists, mapValues } from '../../runtime.ts';
export interface UpdateShowroom2ResponseDataFixtures {
  type: UpdateShowroom2ResponseDataFixturesTypeEnum;
  displayLabel: string;
  slotsPerUnit: number;
  /**
   * Units in effect: `units`, else what the automatic layout uses (at least 1).
   */
  unitsInEffect: number;
  capacity: number;
  /**
   * Made for stock with no fixture of its kind; not saved until an edit touches it.
   */
  auto: boolean;
  id: string;
  /**
   * The display apparatus: a space profile slug from GET /showroom/catalog (`sneakers`, `cards_graded`, `*`).
   */
  display: string;
  /**
   * The sign over it, at most 40 characters. Null = the display's own label.
   */
  label?: string | null;
  hidden: boolean;
  /**
   * Where it stands on the floor, metres [x, z] (back wall z = 0). Null = laid out automatically.
   */
  position?: Array<number> | null;
  /**
   * Yaw in radians. Null = automatic.
   */
  rotation?: number | null;
  /**
   * How many units (cases, bays, pages) it has. Null = as many as its stock needs.
   */
  units?: number | null;
  /**
   * The holder it stands as (fixtures.ts FIXTURE_HOLDERS; premium ones bought in the cosmetics market). Null = free.
   */
  holder?: string | null;
}

export enum UpdateShowroom2ResponseDataFixturesTypeEnum {
  Table = 'table',
  Bin = 'bin',
  Case = 'case',
  Shelf = 'shelf',
  Wall = 'wall',
  Rack = 'rack'
}

export function UpdateShowroom2ResponseDataFixturesFromJSON(json: any): UpdateShowroom2ResponseDataFixtures {
  return UpdateShowroom2ResponseDataFixturesFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataFixturesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataFixtures {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'displayLabel': json['displayLabel'],
    'slotsPerUnit': json['slotsPerUnit'],
    'unitsInEffect': json['unitsInEffect'],
    'capacity': json['capacity'],
    'auto': json['auto'],
    'id': json['id'],
    'display': json['display'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'hidden': json['hidden'],
    'position': !exists(json, 'position') ? undefined : json['position'],
    'rotation': !exists(json, 'rotation') ? undefined : json['rotation'],
    'units': !exists(json, 'units') ? undefined : json['units'],
    'holder': !exists(json, 'holder') ? undefined : json['holder'],
  };
}

export function UpdateShowroom2ResponseDataFixturesToJSON(value?: UpdateShowroom2ResponseDataFixtures | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'displayLabel': value.displayLabel,
    'slotsPerUnit': value.slotsPerUnit,
    'unitsInEffect': value.unitsInEffect,
    'capacity': value.capacity,
    'auto': value.auto,
    'id': value.id,
    'display': value.display,
    'label': value.label,
    'hidden': value.hidden,
    'position': value.position,
    'rotation': value.rotation,
    'units': value.units,
    'holder': value.holder,
  };
}

